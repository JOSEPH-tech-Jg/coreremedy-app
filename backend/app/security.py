from datetime import datetime, timedelta, timezone
import hashlib
import hmac
import secrets
import urllib.request

import bcrypt
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from sqlalchemy.orm import Session

from .config import settings
from .database import get_db
from .models import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

_serializer = URLSafeTimedSerializer(settings.jwt_secret, salt="coreremedy-email")


def password_is_breached(password: str) -> bool:
    """Check a password against HaveIBeenPwned using k-anonymity (only the hash
    prefix ever leaves the server). Offline-safe: returns False on any error."""
    if not password:
        return False
    sha1 = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()
    prefix, suffix = sha1[:5], sha1[5:]
    try:
        req = urllib.request.Request(
            f"https://api.pwnedpasswords.com/range/{prefix}",
            headers={"User-Agent": "coreremedy-api"},
        )
        with urllib.request.urlopen(req, timeout=10) as resp:
            for line in resp.read().decode("utf-8").splitlines():
                candidate, _count = line.split(":", 1)
                if hmac.compare_digest(candidate, suffix):
                    return True
    except Exception:  # noqa: BLE001 — don't block registration on network failures
        return False
    return False


def generate_verification_code() -> str:
    return f"{secrets.randbelow(1_000_000):06d}"


def hash_verification_code(code: str) -> str:
    return hashlib.sha256(code.encode("utf-8")).hexdigest()


def verify_verification_code(code: str, code_hash: str) -> bool:
    return hmac.compare_digest(hash_verification_code(code), code_hash)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8"), hashed.encode("utf-8"))
    except ValueError:
        return False


def create_access_token(subject: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    payload = {"sub": subject, "exp": expire}
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def create_email_token(email: str, purpose: str, expires_hours: int = 24) -> str:
    return _serializer.dumps({"email": email, "purpose": purpose})


def read_email_token(token: str, purpose: str, expires_hours: int = 24) -> str:
    """Returns the email if the token is valid and matches the purpose."""
    try:
        data = _serializer.loads(token, max_age=expires_hours * 3600)
    except (BadSignature, SignatureExpired):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This link is invalid or has expired.",
        )
    if data.get("purpose") != purpose:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This link is invalid or has expired.",
        )
    return data["email"]


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    credentials_exc = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
        subject = payload.get("sub")
        if subject is None:
            raise credentials_exc
    except jwt.PyJWTError:
        raise credentials_exc

    user = db.query(User).filter(User.email == subject).first()
    if user is None:
        raise credentials_exc
    return user
