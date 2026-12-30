from datetime import datetime, timedelta

from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import (
    FactCheck,
    FocusSession,
    ResilienceAssessment,
    SavingsGoal,
    SkillGoal,
    User,
)
from ..schemas import DashboardOut
from ..security import get_current_user

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/", response_model=DashboardOut)
def dashboard(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    latest = (
        db.query(ResilienceAssessment)
        .filter(ResilienceAssessment.user_id == user.id)
        .order_by(ResilienceAssessment.created_at.desc())
        .first()
    )

    savings_total = (
        db.query(func.coalesce(func.sum(SavingsGoal.current_amount), 0.0))
        .filter(SavingsGoal.user_id == user.id)
        .scalar()
    )

    week_ago = datetime.utcnow() - timedelta(days=7)
    weekly_minutes = (
        db.query(func.coalesce(func.sum(FocusSession.minutes), 0))
        .filter(
            FocusSession.user_id == user.id,
            FocusSession.completed_at >= week_ago,
        )
        .scalar()
    )

    active_skills = (
        db.query(SkillGoal)
        .filter(SkillGoal.user_id == user.id)
        .order_by(SkillGoal.id.desc())
        .limit(5)
        .all()
    )

    recent_fact_checks = (
        db.query(FactCheck)
        .filter(FactCheck.user_id == user.id)
        .order_by(FactCheck.created_at.desc())
        .limit(5)
        .all()
    )

    return DashboardOut(
        resilience_index=latest.resilience_index if latest else None,
        latest_assessment={
            "id": latest.id,
            "scores": latest.scores,
            "created_at": latest.created_at,
        }
        if latest
        else None,
        savings_total=float(savings_total),
        focus_minutes_this_week=int(weekly_minutes),
        active_skills=active_skills,
        recent_fact_checks=recent_fact_checks,
    )
