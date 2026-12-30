from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from ..database import get_db
from ..config import settings
from ..mailer import send_reset_email, send_verification_code
from ..models import User
from ..ratelimit import limiter
from ..security import (
    create_access_token,
    create_email_token,
    generate_verification_code,
    get_current_user,
    hash_password,
    hash_verification_code,
    password_is_breached,
    read_email_token,
    verify_password,
    verify_verification_code,
)
from ..totp import generate_secret, generate_uri, verify_totp
from ..schemas import (
    MessageOut,
    RequestReset,
    ResetPassword,
    Token,
    TotpSetupOut,
    TotpVerify,
    UserOut,
    UserRegister,
    VerifyCode,
    VerifyEmail,
)

router = APIRouter()

VERIFY_PURPOSE = "verify-email"
RESET_PURPOSE = "reset-password"
VERIFY_CODE_TTL = timedelta(minutes=15)


@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
@limiter.limit("10/hour")
def register(request: Request, payload: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")
    if settings.enforce_password_breach and password_is_breached(payload.password):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="This password has appeared in known data breaches. Please choose a different one.",
        )
    user = User(
        email=payload.email,
        full_name=payload.full_name,
        hashed_password=hash_password(payload.password),
        # Email verification is currently hidden: new members are auto-verified
        # and go straight to the hub. The code/email machinery remains available
        # below (verify-code, resend, send_verification_code) if re-enabled later.
        email_verified=True,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = create_access_token(subject=user.email)

    return Token(access_token=token)


@router.post("/verify-code", response_model=MessageOut)
@limiter.limit("10/hour")
def verify_code(request: Request, payload: VerifyCode, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if user.email_verified:
        return MessageOut(message="Your email is already verified.")
    if not user.verification_code_hash or not user.verification_code_expires:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No verification code issued. Register again or request a new code.",
        )
    if user.verification_code_expires < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This code has expired. Request a new one.",
        )
    if not verify_verification_code(payload.code, user.verification_code_hash):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Incorrect code.")
    user.email_verified = True
    user.verification_code_hash = None
    user.verification_code_expires = None
    db.commit()
    return MessageOut(message="Your email is verified. Welcome to COREREMEDY.")


@router.post("/verify-email", response_model=MessageOut)
def verify_email(payload: VerifyEmail, db: Session = Depends(get_db)):
    email = read_email_token(payload.token, VERIFY_PURPOSE)
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if user.email_verified:
        return MessageOut(message="Your email is already verified.")
    user.email_verified = True
    db.commit()
    return MessageOut(message="Your email is verified. Welcome to COREREMEDY.")


@router.post("/resend-verification", response_model=MessageOut)
@limiter.limit("3/hour")
def resend_verification(request: Request, payload: RequestReset, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if user.email_verified:
        return MessageOut(message="Your email is already verified.")
    code = generate_verification_code()
    user.verification_code_hash = hash_verification_code(code)
    user.verification_code_expires = datetime.utcnow() + VERIFY_CODE_TTL
    db.commit()
    send_verification_code(user.email, code)
    return MessageOut(message="A new verification code has been sent.")


@router.post("/request-reset", response_model=MessageOut)
@limiter.limit("3/hour")
def request_reset(request: Request, payload: RequestReset, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    # Always return the same message even if the email doesn't exist (no user enumeration).
    if not user:
        return MessageOut(message="If that account exists, a reset link has been sent.")
    token = create_email_token(user.email, RESET_PURPOSE)
    link = f"{settings.frontend_url}/member/reset-password?token={token}"
    send_reset_email(user.email, link)
    return MessageOut(message="If that account exists, a reset link has been sent.")


@router.post("/reset-password", response_model=MessageOut)
def reset_password(payload: ResetPassword, db: Session = Depends(get_db)):
    email = read_email_token(payload.token, RESET_PURPOSE)
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    user.hashed_password = hash_password(payload.new_password)
    db.commit()
    return MessageOut(message="Your password has been updated. Please sign in.")


@router.post("/login", response_model=Token)
@limiter.limit("10/minute")
def login(request: Request, form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == form.username).first()
    if not user or not verify_password(form.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = create_access_token(subject=user.email)
    return Token(access_token=token)


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    return current_user


@router.post("/totp/setup", response_model=TotpSetupOut)
def totp_setup(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Generate and persist a TOTP secret; return URI to add via an authenticator app."""
    if current_user.totp_enabled:
        raise HTTPException(status_code=400, detail="Two-factor authentication is already enabled.")
    secret = generate_secret()
    current_user.totp_secret = secret
    db.commit()
    uri = generate_uri(secret, current_user.email)
    return TotpSetupOut(secret=secret, uri=uri)


@router.post("/totp/enable", response_model=MessageOut)
def totp_enable(
    payload: TotpVerify,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.totp_enabled:
        raise HTTPException(status_code=400, detail="Two-factor authentication is already enabled.")
    if not current_user.totp_secret:
        raise HTTPException(
            status_code=400,
            detail="Request a TOTP setup first to generate a secret.",
        )
    if not verify_totp(current_user.totp_secret, payload.code):
        raise HTTPException(status_code=400, detail="Incorrect code. Please try again.")
    current_user.totp_enabled = True
    db.commit()
    return MessageOut(message="Two-factor authentication enabled.")


@router.post("/totp/disable", response_model=MessageOut)
def totp_disable(
    payload: TotpVerify,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_totp(current_user.totp_secret or "", payload.code):
        raise HTTPException(status_code=400, detail="Incorrect code. Please try again.")
    current_user.totp_enabled = False
    current_user.totp_secret = None
    db.commit()
    return MessageOut(message="Two-factor authentication disabled.")

