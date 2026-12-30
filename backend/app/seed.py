from datetime import datetime, timedelta

from sqlalchemy.orm import Session

from .models import (
    CircleMembership,
    CrisisContact,
    FactCheck,
    FocusSession,
    PeerCircle,
    ProviderDirectoryEntry,
    ResilienceAssessment,
    SavingsGoal,
    ScamAlert,
    SkillGoal,
    User,
)
from .security import hash_password

CIRCLES = [
    {
        "name": "First-time savers",
        "description": "A structured circle for people building their first emergency fund. Weekly check-ins.",
        "category": "finance",
        "capacity": 15,
    },
    {
        "name": "Gig workers united",
        "description": "For drivers, freelancers, and informal workers navigating irregular income.",
        "category": "finance",
        "capacity": 15,
    },
    {
        "name": "Caregivers supporting caregivers",
        "description": "Family caregivers sharing time tools and emotional support.",
        "category": "family",
        "capacity": 12,
    },
    {
        "name": "Young founders",
        "description": "Students and new graduates building skills and first ventures together.",
        "category": "career",
        "capacity": 15,
    },
    {
        "name": "Small-shop owners",
        "description": "Kiosk and shop owners trading cash-flow and inventory tips.",
        "category": "business",
        "capacity": 15,
    },
    {
        "name": "Calm minds circle",
        "description": "A moderated peer support circle with trained moderators and mental-health first aid.",
        "category": "wellbeing",
        "capacity": 12,
    },
]

ALERTS = [
    {
        "title": "Fake loan agent calls",
        "description": "Scammers are calling, asking for an 'activation fee' before releasing a loan. No real lender does this.",
        "severity": "high",
    },
    {
        "title": "Copycat delivery apps",
        "description": "Fake delivery apps are collecting card details. Always verify the app's spelling and downloads.",
        "severity": "medium",
    },
    {
        "title": "'Work from home' advance-fee jobs",
        "description": "Offers that require a payment to 'secure a job' are almost always scams. Real employers pay you.",
        "severity": "high",
    },
    {
        "title": "Grandparent emergency texts",
        "description": "Fake texts claiming a relative needs urgent money. Confirm with a second family member first.",
        "severity": "medium",
    },
]


DEMO_EMAIL = "demo@coreremedy.org"
DEMO_PASSWORD = "demo12345"
DEMO_NAME = "Demo Member"

# Sample data shown in the demo account so visitors can test every tool instantly.
DEMO_ASSESSMENT_ANSWERS = {
    "health": 3,
    "finance": 2,
    "truth": 4,
    "link": 5,
    "time": 3,
    "skill": 2,
    "safety": 3,
}

DEMO_GOALS = [
    {"name": "Emergency fund", "target_amount": 300, "current_amount": 120, "monthly_target": 20},
    {"name": "School fees", "target_amount": 800, "current_amount": 350, "monthly_target": 50},
]

DEMO_FOCUS_SESSIONS = [
    {"minutes": 25, "label": "Morning deep work"},
    {"minutes": 50, "label": "Learning new skill"},
    {"minutes": 25, "label": "Reading"},
]

DEMO_SKILLS = [
    {"skill": "Basic accounting", "progress": 40},
    {"skill": "Digital literacy", "progress": 70},
]

DEMO_FACT_CHECKS = [
    {"claim": "Do vaccines cause autism?", "verdict": "unverified", "confidence": 0.4},
    {"claim": "The WHO says vaccines are safe and effective.", "verdict": "likely credible", "confidence": 0.8},
]


def seed_demo(db: Session) -> None:
    demo = db.query(User).filter(User.email == DEMO_EMAIL).first()
    if demo:
        return

    demo = User(
        email=DEMO_EMAIL,
        full_name=DEMO_NAME,
        hashed_password=hash_password(DEMO_PASSWORD),
        is_active=True,
        is_member=True,
        email_verified=True,
    )
    db.add(demo)
    db.commit()
    db.refresh(demo)

    scores = {root: round(v / 5.0 * 100.0, 1) for root, v in DEMO_ASSESSMENT_ANSWERS.items()}
    db.add(
        ResilienceAssessment(
            user_id=demo.id,
            scores=scores,
            answers=DEMO_ASSESSMENT_ANSWERS,
            resilience_index=round(sum(scores.values()) / len(scores), 1),
        )
    )

    for g in DEMO_GOALS:
        db.add(SavingsGoal(user_id=demo.id, **g))

    now = datetime.utcnow()
    for i, s in enumerate(DEMO_FOCUS_SESSIONS):
        db.add(
            FocusSession(
                user_id=demo.id,
                minutes=s["minutes"],
                label=s["label"],
                completed_at=now - timedelta(days=i),
            )
        )

    for s in DEMO_SKILLS:
        db.add(SkillGoal(user_id=demo.id, skill=s["skill"], progress=s["progress"]))

    for c in DEMO_FACT_CHECKS:
        db.add(FactCheck(user_id=demo.id, **c))

    first_circle = db.query(PeerCircle).order_by(PeerCircle.id).first()
    if first_circle:
        db.add(CircleMembership(user_id=demo.id, circle_id=first_circle.id))

    db.commit()


CRISIS_CONTACTS = [
    {
        "country": "US",
        "name": "988 Suicide & Crisis Lifeline",
        "phone": "988",
        "url": "https://988lifeline.org",
        "active": True,
    },
    {
        "country": "US",
        "name": "Crisis Text Line",
        "phone": "Text HOME to 741741",
        "url": "https://www.crisistextline.org",
        "active": True,
    },
    {
        "country": "UK",
        "name": "Samaritans",
        "phone": "116 123",
        "url": "https://www.samaritans.org",
        "active": True,
    },
    {
        "country": "CA",
        "name": "Talk Suicide Canada",
        "phone": "1-833-456-4566",
        "url": "https://talksuicide.ca",
        "active": True,
    },
]

PROVIDERS = [
    {
        "name": "Wellspring Coaching",
        "kind": "wellness",
        "specialty": "Stress management & resilience coaching",
        "region": "East Africa",
        "website": "https://example.com/wellspring",
        "about": "Independent resilience coaching. Manual verification only.",
        "verification": "manual",
        "status": "active",
    },
    {
        "name": "Root Financial Guides",
        "kind": "coach",
        "specialty": "Personal budgeting & emergency funds",
        "region": "English",
        "website": "https://example.com/rootfinance",
        "about": "Financial literacy guides for first-time savers.",
        "verification": "primary_source_verified",
        "status": "active",
    },
]


def seed(db: Session) -> None:
    if db.query(PeerCircle).count() == 0:
        for c in CIRCLES:
            db.add(PeerCircle(**c))
    if db.query(ScamAlert).count() == 0:
        now = datetime.utcnow()
        for i, a in enumerate(ALERTS):
            db.add(
                ScamAlert(
                    title=a["title"],
                    description=a["description"],
                    severity=a["severity"],
                    published_at=now.replace(day=max(1, now.day - i)),
                )
            )
    if not db.query(CrisisContact).filter(CrisisContact.active.is_(True)).first():
        for c in CRISIS_CONTACTS:
            db.add(CrisisContact(**c))
    if db.query(ProviderDirectoryEntry).count() == 0:
        for p in PROVIDERS:
            db.add(ProviderDirectoryEntry(**p))
    seed_demo(db)
    db.commit()
