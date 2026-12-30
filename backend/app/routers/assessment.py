from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import CrisisContact, ResilienceAssessment, User
from ..schemas import AssessmentOut, AssessmentSubmit, CrisisContactOut
from ..security import get_current_user

router = APIRouter(prefix="/assessment", tags=["assessment"])

# Brief Resilience Scale (Smith et al., 2008) — validated, free for use.
# 6 items, 5-point Likert (1 = strongly disagree ... 5 = strongly agree).
# Items 2, 4, 6 are reverse-scored. Raw score = sum / 6 (range 1-5).
BRS_ITEMS: dict[str, dict] = {
    "brs1": {"text": "I tend to bounce back quickly after hard times.", "reverse": False},
    "brs2": {"text": "I have a hard time making it through stressful events.", "reverse": True},
    "brs3": {"text": "It does not take me long to recover from a stressful event.", "reverse": False},
    "brs4": {"text": "It is hard for me to snap back when something bad happens.", "reverse": True},
    "brs5": {"text": "I usually come through difficult times with little trouble.", "reverse": False},
    "brs6": {"text": "I tend to take a long time to get over set-backs in my life.", "reverse": True},
}

# Legacy single-question-per-root answers are still accepted and merged, but the
# validated BRS score is the headline resilience index.
ROOTS = ["health", "finance", "truth", "link", "time", "skill", "safety"]

RECOMMENDATIONS: dict[str, dict] = {
    "health": {
        "low": "Start with our Health guide: learn the warning signs and build a simple 5-minute daily check-in.",
        "high": "Keep it up. Revisit the Health guide when you feel run down or worried.",
    },
    "finance": {
        "low": "Try our Finance tool: one tiny savings goal this week, no matter how small, builds momentum.",
        "high": "Great. Consider raising your monthly savings target to keep growing your buffer.",
    },
    "truth": {
        "low": "Use the Fact-Checker before sharing anything. One check a day builds the habit of verification.",
        "high": "You're checking sources. Keep doing it and share that habit with your circle.",
    },
    "link": {
        "low": "Join a Peer Circle in our Link tool — a small trusted group is the strongest protection we know.",
        "high": "You're well connected. Offer to welcome a new member into your circle.",
    },
    "time": {
        "low": "Try our Time tool: one 25-minute focus block a day is enough to start.",
        "high": "Your focus is strong. Add a second daily block if you feel ready.",
    },
    "skill": {
        "low": "Pick one skill in our Skill tool and set a tiny weekly goal. Small steps compound.",
        "high": "You're progressing well. Consider teaching what you've learned to someone else.",
    },
    "safety": {
        "low": "Read the latest Scam Alerts and learn the three warning signs in our Safety guide.",
        "high": "Stay alert — scams evolve. Check the alerts page once a week.",
    },
}

# Mapping of BRS mean scores to a plain-language band (based on published norms).
BRS_NORMS = {
    "high": (4.01, 5.0, "You tend to bounce back quickly and recover well from stress."),
    "normal": (3.01, 4.0, "Your resilience is in the normal range. Small, consistent habits can raise it further."),
    "low": (1.0, 3.0, "You may be finding it hard to recover from stress right now. The tools below and the crisis resources are here to help."),
}


def _brs_band(mean: float) -> str:
    for name, (lo, hi, _) in BRS_NORMS.items():
        if lo <= mean <= hi:
            return name
    return "normal"


def _brs_mean(answers: dict[str, int]) -> float:
    values = []
    for key, item in BRS_ITEMS.items():
        value = answers.get(key)
        if value is None or not (1 <= value <= 5):
            value = 3
        if item["reverse"]:
            value = 6 - value
        values.append(value)
    return round(sum(values) / len(values), 2) if values else 0.0


@router.post("/", response_model=AssessmentOut, status_code=201)
def submit_assessment(
    payload: AssessmentSubmit,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if not payload.answers:
        raise HTTPException(status_code=422, detail="No answers provided")

    # Validated BRS base score (1-5 mean), headline index mapped to 0-100.
    brs_mean = _brs_mean(payload.answers)
    brs_index = round((brs_mean - 1) / 4 * 100, 1)

    # Root scores from legacy single-question answers (still supported).
    root_scores: dict[str, float] = {}
    for key, root in {
        "health": "health",
        "finance": "finance",
        "truth": "truth",
        "link": "link",
        "time": "time",
        "skill": "skill",
        "safety": "safety",
    }.items():
        value = payload.answers.get(key)
        if value is None or not (1 <= value <= 5):
            value = 3
        root_scores[root] = round(value / 5.0 * 100.0, 1)

    # Overall resilience index blends the validated BRS with root self-report.
    if root_scores:
        resilience_index = round((brs_index + sum(root_scores.values()) / len(root_scores)) / 2, 1)
    else:
        resilience_index = brs_index

    recommendations = {
        root: (
            RECOMMENDATIONS[root]["low"]
            if score < 60
            else RECOMMENDATIONS[root]["high"]
        )
        for root, score in root_scores.items()
    }

    scores = dict(root_scores)
    scores["resilience_brs"] = brs_mean
    scores["resilience_index"] = resilience_index
    scores["resilience_band"] = _brs_band(brs_mean)

    assessment = ResilienceAssessment(
        user_id=user.id,
        scores=scores,
        answers=payload.answers,
        resilience_index=resilience_index,
    )
    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    user.is_member = True
    db.commit()

    result = AssessmentOut.model_validate(assessment)
    result.recommendations = recommendations
    if brs_mean < 3.0:
        result.recommendations["_crisis"] = (
            "Your responses suggest you may be under heavy stress right now. "
            "If you are in crisis, call 988 (US) or your local helpline — this is not a substitute for professional care."
        )
    return result


@router.get("/latest", response_model=AssessmentOut | None)
def latest_assessment(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return (
        db.query(ResilienceAssessment)
        .filter(ResilienceAssessment.user_id == user.id)
        .order_by(ResilienceAssessment.created_at.desc())
        .first()
    )


@router.get("/crisis-resources", response_model=list[CrisisContactOut])
def crisis_resources(db: Session = Depends(get_db)):
    """Localized crisis helplines shown on the safety/assessment screens."""
    return (
        db.query(CrisisContact)
        .filter(CrisisContact.active.is_(True))
        .order_by(CrisisContact.country)
        .all()
    )
