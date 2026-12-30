from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import WaitlistEntry
from ..ratelimit import limiter
from ..schemas import WaitlistCreate

router = APIRouter()


@router.post("/waitlist", status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def join_waitlist(request: Request, payload: WaitlistCreate, db: Session = Depends(get_db)):
    existing = db.query(WaitlistEntry).filter(WaitlistEntry.email == payload.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You're already on the list. We'll be in touch.",
        )
    entry = WaitlistEntry(name=payload.name, email=payload.email)
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return {"id": entry.id, "message": "Welcome to COREREMEDY. You're on the list."}
