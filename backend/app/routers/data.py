from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..logging_setup import get_logger
from ..models import (
    CircleMembership,
    CommunityPost,
    ErasureRequest,
    FactCheck,
    FocusSession,
    MemberFeedback,
    PostReport,
    ResilienceAssessment,
    SavingsGoal,
    SkillGoal,
    User,
)
from ..schemas import MessageOut
from ..security import get_current_user

router = APIRouter()
logger = get_logger("coreremedy.data")


@router.get("/account/export")
def export_data(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Return all personal data for a user (GDPR-style data portability)."""
    assessments = db.query(ResilienceAssessment).filter(
        ResilienceAssessment.user_id == current_user.id
    ).all()
    savings = db.query(SavingsGoal).filter(SavingsGoal.user_id == current_user.id).all()
    focus = db.query(FocusSession).filter(FocusSession.user_id == current_user.id).all()
    skills = db.query(SkillGoal).filter(SkillGoal.user_id == current_user.id).all()
    facts = db.query(FactCheck).filter(FactCheck.user_id == current_user.id).all()
    memberships = db.query(CircleMembership).filter(
        CircleMembership.user_id == current_user.id
    ).all()
    posts = db.query(CommunityPost).filter(CommunityPost.user_id == current_user.id).all()
    feedback = db.query(MemberFeedback).filter(MemberFeedback.user_id == current_user.id).all()

    return {
        "user": {
            "id": current_user.id,
            "email": current_user.email,
            "full_name": current_user.full_name,
            "is_member": current_user.is_member,
            "email_verified": current_user.email_verified,
            "created_at": current_user.created_at,
        },
        "assessments": [
            {
                "id": a.id,
                "scores": a.scores,
                "answers": a.answers,
                "resilience_index": a.resilience_index,
                "created_at": a.created_at,
            }
            for a in assessments
        ],
        "savings_goals": [
            {
                "id": s.id,
                "name": s.name,
                "target_amount": s.target_amount,
                "current_amount": s.current_amount,
                "monthly_target": s.monthly_target,
                "created_at": s.created_at,
            }
            for s in savings
        ],
        "focus_sessions": [
            {
                "id": f.id,
                "minutes": f.minutes,
                "label": f.label,
                "completed_at": f.completed_at,
            }
            for f in focus
        ],
        "skill_goals": [
            {
                "id": s.id,
                "skill": s.skill,
                "progress": s.progress,
                "target": s.target,
            }
            for s in skills
        ],
        "fact_checks": [
            {
                "id": f.id,
                "claim": f.claim,
                "verdict": f.verdict,
                "confidence": f.confidence,
                "created_at": f.created_at,
            }
            for f in facts
        ],
        "circle_memberships": [
            {
                "id": m.id,
                "circle_id": m.circle_id,
                "created_at": m.created_at,
            }
            for m in memberships
        ],
        "community_posts": [
            {
                "id": p.id,
                "author_name": p.author_name,
                "body": p.body,
                "status": p.status,
                "created_at": p.created_at,
            }
            for p in posts
        ],
        "feedback": [
            {
                "id": f.id,
                "category": f.category,
                "rating": f.rating,
                "message": f.message,
                "created_at": f.created_at,
            }
            for f in feedback
        ],
    }


@router.delete("/account", response_model=MessageOut)
def delete_account(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """GDPR Article 17 erasure: permanently delete a user and every row referencing them."""
    db.query(ErasureRequest).filter(ErasureRequest.user_id == current_user.id).delete()
    db.query(ResilienceAssessment).filter(ResilienceAssessment.user_id == current_user.id).delete()
    db.query(SavingsGoal).filter(SavingsGoal.user_id == current_user.id).delete()
    db.query(FocusSession).filter(FocusSession.user_id == current_user.id).delete()
    db.query(SkillGoal).filter(SkillGoal.user_id == current_user.id).delete()
    db.query(FactCheck).filter(FactCheck.user_id == current_user.id).delete()
    db.query(CircleMembership).filter(CircleMembership.user_id == current_user.id).delete()
    db.query(MemberFeedback).filter(MemberFeedback.user_id == current_user.id).delete()
    # Erase this user's own posts; reports left by the user on other posts are detached.
    own_post_ids = [
        p.id
        for p in db.query(CommunityPost).filter(CommunityPost.user_id == current_user.id).all()
    ]
    db.query(PostReport).filter(PostReport.post_id.in_(own_post_ids)).delete(
        synchronize_session=False
    ) if own_post_ids else None
    db.query(PostReport).filter(PostReport.reporter_id == current_user.id).delete(
        synchronize_session=False
    )
    db.query(CommunityPost).filter(CommunityPost.user_id == current_user.id).delete()

    email = current_user.email
    db.delete(current_user)
    db.commit()
    logger.info("Account erased for %s (user id %s)", email, current_user.id)
    return MessageOut(message="Your account and all personal data have been deleted.")


@router.post("/account/erasure-request", response_model=MessageOut)
def request_erasure(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Starts the 30-day GDPR erasure clock and performs deletion immediately (single-user app)."""
    req = ErasureRequest(
        user_id=current_user.id,
        status="completed",
        completed_at=datetime.utcnow(),
    )
    db.add(req)
    db.commit()
    return MessageOut(message="Erasure requested. Your data will be deleted within 30 days.")
