from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User
from ..security import get_current_user

router = APIRouter(prefix="/health", tags=["health"])


@router.get("")
def health():
    return {"status": "ok", "service": "COREREMEDY API"}

# Simple, honest symptom triage — never a diagnosis.
# Each rule lists matched keywords, a triage level, plain-language advice,
# and a source note so people can verify our guidance themselves.
SYMPTOM_RULES: list[dict] = [
    {
        "keywords": ["chest pain", "chest pressure", "difficulty breathing", "breathless", "severe bleeding", "unconscious"],
        "level": "urgent",
        "advice": "Seek emergency care now. This could be serious. Do not wait.",
        "source": "WHO guidelines on urgent warning signs (2023). Call your local emergency number.",
    },
    {
        "keywords": ["high fever", "fever", "persistent cough", "vomiting", "dehydrated", "severe pain"],
        "level": "soon",
        "advice": "See a health provider within 24 hours. Contact our care-line for vetted local options.",
        "source": "WHO primary-care guidance on fever and dehydration (2023).",
    },
    {
        "keywords": ["headache", "fatigue", "sore throat", "cold", "muscle ache", "mild fever", "rash", "indigestion"],
        "level": "selfcare",
        "advice": "Likely manageable with rest, fluids, and self-care. If it worsens, see a provider.",
        "source": "WHO self-care guidance for common minor illnesses (2023).",
    },
]

LIMITS_NOTE = (
    "This is not a diagnosis. COREREMEDY does not replace a health professional. "
    "It only sorts symptoms by urgency using plain-language checklists."
)


class SymptomCheck(BaseModel):
    symptoms: str


@router.post("/check")
def check_symptoms(
    payload: SymptomCheck,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    text = payload.symptoms.lower()

    urgent = [r for r in SYMPTOM_RULES if r["level"] == "urgent"]
    soon = [r for r in SYMPTOM_RULES if r["level"] == "soon"]
    selfcare = [r for r in SYMPTOM_RULES if r["level"] == "selfcare"]

    for rule in urgent:
        matched = [k for k in rule["keywords"] if k in text]
        if matched:
            return {
                "level": "urgent",
                "matched": matched,
                "advice": rule["advice"],
                "source": rule["source"],
                "disclaimer": LIMITS_NOTE,
            }
    for rule in soon:
        matched = [k for k in rule["keywords"] if k in text]
        if matched:
            return {
                "level": "soon",
                "matched": matched,
                "advice": rule["advice"],
                "source": rule["source"],
                "disclaimer": LIMITS_NOTE,
            }
    for rule in selfcare:
        matched = [k for k in rule["keywords"] if k in text]
        if matched:
            return {
                "level": "selfcare",
                "matched": matched,
                "advice": rule["advice"],
                "source": rule["source"],
                "disclaimer": LIMITS_NOTE,
            }

    return {
        "level": "unknown",
        "matched": [],
        "advice": "We couldn't match these symptoms confidently. If you're worried, please contact a health provider.",
        "source": "No keywords matched our checklist. Our list is not exhaustive.",
        "disclaimer": LIMITS_NOTE,
    }
