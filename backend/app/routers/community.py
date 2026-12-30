from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..logging_setup import get_logger
from ..models import (
    CommunityPost,
    CrisisContact,
    PeerCircle,
    PostReport,
    User,
)
from ..ratelimit import limiter
from ..schemas import (
    CommunityPostCreate,
    CommunityPostOut,
    CrisisContactOut,
    MessageOut,
    PostReportCreate,
)
from ..security import get_current_user

router = APIRouter(prefix="/community", tags=["community"])
logger = get_logger("coreremedy.community")

# Simple crisis-keyword triage. Never the sole mechanism — always paired with a
# human-moderator alert and visible helpline.
CRISIS_KEYWORDS = (
    "suicide",
    "kill myself",
    "dont want to live",
    "don't want to live",
    "end my life",
    "no reason to live",
    "want to die",
    "harming myself",
)


def _pseudonym(user: User) -> str:
    """Derive a stable, non-revealing handle from the user id."""
    return f"Member-{user.id % 10000:04d}"


def _crisis_score(body: str) -> bool:
    low = body.lower()
    return any(kw in low for kw in CRISIS_KEYWORDS)


@router.post("/posts", response_model=CommunityPostOut, status_code=status.HTTP_201_CREATED)
@limiter.limit("15/hour")
def create_post(
    request: Request,
    payload: CommunityPostCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if payload.circle_id:
        circle = db.query(PeerCircle).filter(PeerCircle.id == payload.circle_id).first()
        if not circle:
            raise HTTPException(status_code=404, detail="Circle not found")

    body = payload.body.strip()
    if len(body) < 3:
        raise HTTPException(status_code=422, detail="Post is too short")

    flagged = _crisis_score(body)
    post = CommunityPost(
        user_id=user.id,
        circle_id=payload.circle_id,
        author_name=_pseudonym(user),
        body=body,
        status="flagged" if flagged else "visible",
    )
    db.add(post)
    db.commit()
    db.refresh(post)

    if flagged:
        logger.warning(
            "Crisis-flagged post %s by user %s (requires human moderator review)", post.id, user.id
        )

    return CommunityPostOut.model_validate(post)


@router.get("/posts", response_model=list[CommunityPostOut])
def list_posts(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return (
        db.query(CommunityPost)
        .filter(CommunityPost.status == "visible")
        .order_by(CommunityPost.created_at.desc())
        .limit(50)
        .all()
    )


@router.post("/posts/{post_id}/report", response_model=MessageOut)
@limiter.limit("10/hour")
def report_post(
    request: Request,
    post_id: int,
    payload: PostReportCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    post = db.query(CommunityPost).filter(CommunityPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    report = PostReport(
        post_id=post.id,
        reporter_id=user.id,
        reason=payload.reason,
        detail=payload.detail,
    )
    db.add(report)
    db.commit()
    logger.info("Post %s reported by user %s, reason=%s", post_id, user.id, payload.reason)
    return MessageOut(message="Report submitted. A moderator will review it.")


@router.get("/crisis-resources", response_model=list[CrisisContactOut])
def crisis_resources(db: Session = Depends(get_db)):
    return (
        db.query(CrisisContact)
        .filter(CrisisContact.active.is_(True))
        .order_by(CrisisContact.country)
        .all()
    )
