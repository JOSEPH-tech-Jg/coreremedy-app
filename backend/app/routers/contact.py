from fastapi import APIRouter, Depends, Request, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import ContactMessage
from ..ratelimit import limiter
from ..schemas import ContactCreate

router = APIRouter()


@router.post("/contact", status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def send_contact(request: Request, payload: ContactCreate, db: Session = Depends(get_db)):
    msg = ContactMessage(
        name=payload.name,
        email=payload.email,
        subject=payload.subject,
        message=payload.message,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return {"id": msg.id, "message": "Thanks — we'll get back to you within 2 business days."}
