from datetime import datetime
from typing import Any

from pydantic import BaseModel, EmailStr, Field


class WaitlistCreate(BaseModel):
    name: str = Field(min_length=1, max_length=255)
    email: EmailStr


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=255)
    email: EmailStr
    subject: str = Field(default="", max_length=255)
    message: str = Field(min_length=1)


class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    full_name: str = Field(min_length=1, max_length=255)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    is_member: bool
    email_verified: bool = False
    role: str = "member"
    totp_enabled: bool = False

    model_config = {"from_attributes": True}


class TotpSetupOut(BaseModel):
    secret: str
    uri: str


class TotpVerify(BaseModel):
    code: str = Field(min_length=6, max_length=6)


class VerifyEmail(BaseModel):
    token: str = Field(min_length=1)


class VerifyCode(BaseModel):
    email: EmailStr
    code: str = Field(min_length=6, max_length=6)


class RequestReset(BaseModel):
    email: EmailStr


class ResetPassword(BaseModel):
    token: str = Field(min_length=1)
    new_password: str = Field(min_length=8, max_length=128)


class MessageOut(BaseModel):
    message: str


class AssessmentSubmit(BaseModel):
    answers: dict[str, int]


class AssessmentOut(BaseModel):
    id: int
    scores: dict[str, Any]
    resilience_index: float
    created_at: datetime
    recommendations: dict[str, str] = {}

    model_config = {"from_attributes": True}


class CrisisContactOut(BaseModel):
    id: int
    country: str
    name: str
    phone: str
    url: str = ""

    model_config = {"from_attributes": True}


class SavingsGoalCreate(BaseModel):
    name: str = Field(min_length=1, max_length=255)
    target_amount: float = Field(ge=0)
    current_amount: float = Field(default=0, ge=0)
    monthly_target: float = Field(default=0, ge=0)


class SavingsGoalOut(BaseModel):
    id: int
    name: str
    target_amount: float
    current_amount: float
    monthly_target: float

    model_config = {"from_attributes": True}


class FocusSessionCreate(BaseModel):
    minutes: int = Field(ge=1, le=600)
    label: str = Field(default="Focus block", max_length=255)


class FocusSessionOut(BaseModel):
    id: int
    minutes: int
    label: str
    completed_at: datetime

    model_config = {"from_attributes": True}


class SkillGoalCreate(BaseModel):
    skill: str = Field(min_length=1, max_length=255)


class SkillGoalUpdate(BaseModel):
    progress: int = Field(ge=0, le=100)


class SkillGoalOut(BaseModel):
    id: int
    skill: str
    progress: int
    target: int

    model_config = {"from_attributes": True}


class FactCheckCreate(BaseModel):
    claim: str = Field(min_length=1)


class FactCheckOut(BaseModel):
    id: int
    claim: str
    verdict: str
    confidence: float
    created_at: datetime
    sources: list[str] = []
    limits: str = ""

    model_config = {"from_attributes": True}


class CircleOut(BaseModel):
    id: int
    name: str
    description: str
    category: str
    capacity: int

    model_config = {"from_attributes": True}


class CircleJoin(BaseModel):
    circle_id: int


class ScamAlertOut(BaseModel):
    id: int
    title: str
    description: str
    severity: str
    published_at: datetime

    model_config = {"from_attributes": True}


class DashboardOut(BaseModel):
    resilience_index: float | None
    latest_assessment: dict[str, Any] | None
    savings_total: float
    focus_minutes_this_week: int
    active_skills: list[SkillGoalOut]
    recent_fact_checks: list[FactCheckOut]


class PartnerApply(BaseModel):
    organization: str = Field(min_length=1, max_length=255)
    contact_name: str = Field(min_length=1, max_length=255)
    email: EmailStr
    phone: str = Field(default="", max_length=50)
    org_type: str = Field(default="", max_length=100)
    interest: str = Field(default="", max_length=2000)


class FeedbackCreate(BaseModel):
    category: str = Field(default="general", max_length=100)
    rating: int = Field(default=0, ge=0, le=5)
    message: str = Field(default="", max_length=5000)


class CommunityPostCreate(BaseModel):
    body: str = Field(min_length=3, max_length=2000)
    circle_id: int | None = None


class CommunityPostOut(BaseModel):
    id: int
    circle_id: int | None = None
    author_name: str
    body: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class PostReportCreate(BaseModel):
    reason: str = Field(default="other", max_length=100)
    detail: str = Field(default="", max_length=2000)


class ProviderOut(BaseModel):
    id: int
    name: str
    kind: str
    specialty: str
    region: str
    website: str
    about: str
    verification: str

    model_config = {"from_attributes": True}
