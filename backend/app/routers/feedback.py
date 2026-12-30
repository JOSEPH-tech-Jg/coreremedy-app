from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import MemberFeedback, User
from ..schemas import FeedbackCreate, MessageOut
from ..security import get_current_user

router = APIRouter()


@router.post("/feedback", response_model=MessageOut, status_code=status.HTTP_201_CREATED)
def submit_feedback(
    payload: FeedbackCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    fb = MemberFeedback(
        user_id=current_user.id,
        category=payload.category,
        rating=payload.rating,
        message=payload.message,
    )
    db.add(fb)
    db.commit()
    db.refresh(fb)
    return MessageOut(message="Thanks — your feedback helps us build a better COREREMEDY.")
