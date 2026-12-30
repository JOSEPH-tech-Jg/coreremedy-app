from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import SkillGoal, User
from ..schemas import SkillGoalCreate, SkillGoalOut, SkillGoalUpdate
from ..security import get_current_user

router = APIRouter(prefix="/skill", tags=["skill"])


@router.get("/goals", response_model=list[SkillGoalOut])
def list_goals(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return (
        db.query(SkillGoal)
        .filter(SkillGoal.user_id == user.id)
        .order_by(SkillGoal.id.desc())
        .all()
    )


@router.post("/goals", response_model=SkillGoalOut, status_code=201)
def create_goal(
    payload: SkillGoalCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    goal = SkillGoal(user_id=user.id, skill=payload.skill)
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


@router.patch("/goals/{goal_id}", response_model=SkillGoalOut)
def update_progress(
    goal_id: int,
    payload: SkillGoalUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    goal = (
        db.query(SkillGoal)
        .filter(SkillGoal.id == goal_id, SkillGoal.user_id == user.id)
        .first()
    )
    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")
    goal.progress = min(max(payload.progress, 0), goal.target)
    db.commit()
    db.refresh(goal)
    return goal
