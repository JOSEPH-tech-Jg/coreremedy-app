from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import PartnerApplication
from ..schemas import PartnerApply

router = APIRouter()


@router.post("/partners/apply", status_code=status.HTTP_201_CREATED)
def apply_partner(payload: PartnerApply, db: Session = Depends(get_db)):
    existing = (
        db.query(PartnerApplication)
        .filter(
            PartnerApplication.email == payload.email,
            PartnerApplication.status == "pending",
        )
        .first()
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have a pending application.",
        )
    app = PartnerApplication(
        organization=payload.organization,
        contact_name=payload.contact_name,
        email=payload.email,
        phone=payload.phone,
        org_type=payload.org_type,
        interest=payload.interest,
    )
    db.add(app)
    db.commit()
    db.refresh(app)
    return {
        "id": app.id,
        "message": "Thanks — we've received your application and will be in touch soon.",
    }
