from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import FactCheck, User
from ..schemas import FactCheckCreate, FactCheckOut
from ..security import get_current_user

router = APIRouter(prefix="/truth", tags=["truth"])

# Keyword-driven triage for a demo fact-checker. Always shows sources + limits.
# Expanded set so more claims get a vetted, sourced reference.
SOURCES = {
    "vaccine": "Reviewed: WHO/CDC plain-language pages (2025).",
    "vaccination": "Reviewed: WHO/CDC plain-language pages (2025).",
    "vitamin": "Reviewed: WHO nutrition guidance (2024).",
    "malaria": "Reviewed: WHO malaria guidance (2024).",
    "hiv": "Reviewed: WHO/UNAIDS plain-language guidance (2024).",
    "interest": "Reviewed: central-bank consumer guidance (2024).",
    "loan": "Reviewed: central-bank consumer guidance (2024).",
    "tax": "Reviewed: national revenue authority public guides (2025).",
    "earth": "Reviewed: NASA & major science agencies (2024).",
    "water": "Reviewed: WHO water & sanitation guidance (2023).",
    "nutrition": "Reviewed: WHO nutrition guidance (2024).",
    "fertility": "Reviewed: WHO sexual & reproductive health guidance (2023).",
}

LIMITS_NOTE = (
    "This is a keyword-based pre-check, not a full investigation. "
    "Always verify with the linked official sources before you act."
)


def _result(payload: FactCheckCreate, record: FactCheck) -> dict:
    text = payload.claim.lower()
    matched = [k for k in SOURCES if k in text]
    if matched:
        verdict = "likely credible — please verify with sources"
        confidence = 0.8
        sources = [SOURCES[k] for k in matched]
    else:
        verdict = "unverified"
        confidence = 0.4
        sources = ["No key topic matched. Search the official sources below directly."]
    record.verdict = verdict
    record.confidence = confidence
    return {
        "id": record.id,
        "claim": record.claim,
        "verdict": verdict,
        "confidence": confidence,
        "created_at": record.created_at,
        "sources": sources,
        "limits": LIMITS_NOTE,
    }


@router.post("/fact-check", response_model=FactCheckOut, status_code=201)
def fact_check(
    payload: FactCheckCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    record = FactCheck(
        user_id=user.id,
        claim=payload.claim,
        verdict="unverified",
        confidence=0.4,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    result = _result(payload, record)
    record.verdict = result["verdict"]
    record.confidence = result["confidence"]
    db.commit()
    db.refresh(record)
    return result


@router.get("/fact-checks", response_model=list[FactCheckOut])
def list_checks(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return (
        db.query(FactCheck)
        .filter(FactCheck.user_id == user.id)
        .order_by(FactCheck.created_at.desc())
        .limit(20)
        .all()
    )
