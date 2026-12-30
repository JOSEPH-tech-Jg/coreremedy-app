from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import CircleMembership, PeerCircle, User
from ..schemas import CircleJoin, CircleOut
from ..security import get_current_user

router = APIRouter(prefix="/link", tags=["link"])


@router.get("/circles", response_model=list[CircleOut])
def list_circles(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return db.query(PeerCircle).order_by(PeerCircle.id).all()


@router.get("/my-circles", response_model=list[CircleOut])
def my_circles(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    memberships = (
        db.query(CircleMembership)
        .filter(CircleMembership.user_id == user.id)
        .all()
    )
    circle_ids = [m.circle_id for m in memberships]
    return (
        db.query(PeerCircle)
        .filter(PeerCircle.id.in_(circle_ids))
        .order_by(PeerCircle.id)
        .all()
    )


@router.post("/circles/join", response_model=CircleOut)
def join_circle(
    payload: CircleJoin,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    circle = db.query(PeerCircle).filter(PeerCircle.id == payload.circle_id).first()
    if not circle:
        raise HTTPException(status_code=404, detail="Circle not found")

    existing = (
        db.query(CircleMembership)
        .filter(
            CircleMembership.user_id == user.id,
            CircleMembership.circle_id == circle.id,
        )
        .first()
    )
    if existing:
        return circle

    member_count = (
        db.query(func.count(CircleMembership.id))
        .filter(CircleMembership.circle_id == circle.id)
        .scalar()
    )
    if member_count >= circle.capacity:
        raise HTTPException(status_code=409, detail="This circle is full")

    db.add(CircleMembership(user_id=user.id, circle_id=circle.id))
    db.commit()
    return circle


@router.post("/circles/{circle_id}/leave", status_code=204)
def leave_circle(
    circle_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    membership = (
        db.query(CircleMembership)
        .filter(
            CircleMembership.user_id == user.id,
            CircleMembership.circle_id == circle_id,
        )
        .first()
    )
    if membership:
        db.delete(membership)
        db.commit()
    return None
