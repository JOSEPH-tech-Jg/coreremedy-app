from datetime import datetime, timedelta

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import FocusSession, User
from ..schemas import FocusSessionCreate, FocusSessionOut
from ..security import get_current_user

router = APIRouter(prefix="/time", tags=["time"])


@router.post("/sessions", response_model=FocusSessionOut, status_code=201)
def log_session(
    payload: FocusSessionCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    session = FocusSession(user_id=user.id, minutes=payload.minutes, label=payload.label)
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.get("/sessions", response_model=list[FocusSessionOut])
def list_sessions(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return (
        db.query(FocusSession)
        .filter(FocusSession.user_id == user.id)
        .order_by(FocusSession.completed_at.desc())
        .limit(50)
        .all()
    )


@router.get("/weekly-total")
def weekly_total(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    week_ago = datetime.utcnow() - timedelta(days=7)
    rows = (
        db.query(FocusSession)
        .filter(
            FocusSession.user_id == user.id,
            FocusSession.completed_at >= week_ago,
        )
        .all()
    )
    return {"weekly_minutes": sum(r.minutes for r in rows)}
