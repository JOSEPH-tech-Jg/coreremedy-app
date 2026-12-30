from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from ..database import get_db
from ..logging_setup import get_logger
from ..models import ProviderDirectoryEntry, User
from ..schemas import ProviderOut
from ..security import get_current_user

router = APIRouter(prefix="/providers", tags=["providers"])
logger = get_logger("coreremedy.providers")


@router.get("", response_model=list[ProviderOut])
def list_providers(
    kind: str | None = Query(default=None),
    region: str | None = Query(default=None),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """Only verified, active providers are ever surfaced to members."""
    query = db.query(ProviderDirectoryEntry).filter(
        ProviderDirectoryEntry.status == "active",
        ProviderDirectoryEntry.verification.in_(
            ["manual", "primary_source_verified", "licensed_professional"]
        ),
    )
    if kind:
        query = query.filter(ProviderDirectoryEntry.kind == kind)
    if region:
        query = query.filter(ProviderDirectoryEntry.region == region)
    return query.order_by(ProviderDirectoryEntry.name).all()
