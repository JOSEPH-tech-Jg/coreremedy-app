from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import ScamAlert, User
from ..schemas import ScamAlertOut
from ..security import get_current_user

router = APIRouter(prefix="/safety", tags=["safety"])


@router.get("/alerts", response_model=list[ScamAlertOut])
def list_alerts(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return (
        db.query(ScamAlert)
        .order_by(ScamAlert.published_at.desc())
        .limit(20)
        .all()
    )
