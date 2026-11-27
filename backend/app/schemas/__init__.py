"""Pydantic schemas for all API request/response models."""
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr, field_validator


# ── Auth ──────────────────────────────────────────────────────────────────────
class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ── Project ───────────────────────────────────────────────────────────────────
class ProjectBase(BaseModel):
    slug: str
    title: str
    tagline: str
    description: str
    problem_statement: Optional[str] = None
    tech_stack: str         # JSON array
    features: str           # JSON array
    challenges: Optional[str] = None
    live_url: Optional[str] = None
    github_url: Optional[str] = None
    category: str
    status: str = "completed"
    is_featured: bool = False
    sort_order: int = 0


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    pass


class ProjectOut(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


# ── Skill ─────────────────────────────────────────────────────────────────────
class SkillBase(BaseModel):
    name: str
    category: str
    status: str
    icon: Optional[str] = None
    sort_order: int = 0


class SkillCreate(SkillBase):
    pass


class SkillUpdate(SkillBase):
    pass


class SkillOut(SkillBase):
    id: int

    model_config = {"from_attributes": True}


# ── Certification ─────────────────────────────────────────────────────────────
class CertificationBase(BaseModel):
    title: str
    issuer: str
    issued_date: Optional[str] = None
    credential_url: Optional[str] = None
    badge_color: str = "#FF9900"
    sort_order: int = 0


class CertificationCreate(CertificationBase):
    pass


class CertificationOut(CertificationBase):
    id: int

    model_config = {"from_attributes": True}


# ── Learning ──────────────────────────────────────────────────────────────────
class DSATopicBase(BaseModel):
    name: str
    status: str = "not-started"
    problems_solved: int = 0
    target_problems: int = 50
    sort_order: int = 0


class DSATopicCreate(DSATopicBase):
    pass


class DSATopicUpdate(DSATopicBase):
    pass


class DSATopicOut(DSATopicBase):
    id: int

    model_config = {"from_attributes": True}


class AWSLearningBase(BaseModel):
    service_name: str
    status: str = "in-progress"
    sort_order: int = 0


class AWSLearningOut(AWSLearningBase):
    id: int

    model_config = {"from_attributes": True}


class LearningStatusOut(BaseModel):
    total_problems_solved: int
    aws_target_date: str
    aws_overall_status: str
    dsa_topics: List[DSATopicOut]
    aws_services: List[AWSLearningOut]
    updated_at: datetime

    model_config = {"from_attributes": True}


class LearningStatusUpdate(BaseModel):
    total_problems_solved: Optional[int] = None
    aws_target_date: Optional[str] = None
    aws_overall_status: Optional[str] = None


# ── Blog ──────────────────────────────────────────────────────────────────────
class BlogPostBase(BaseModel):
    slug: str
    title: str
    excerpt: str
    content: str
    tags: str = "[]"
    published: bool = False


class BlogPostCreate(BlogPostBase):
    pass


class BlogPostUpdate(BlogPostBase):
    pass


class BlogPostOut(BlogPostBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class BlogPostSummary(BaseModel):
    """Lightweight blog post for listing (no full content)."""
    id: int
    slug: str
    title: str
    excerpt: str
    tags: str
    published: bool
    created_at: datetime

    model_config = {"from_attributes": True}


# ── Contact ───────────────────────────────────────────────────────────────────
class ContactMessageCreate(BaseModel):
    name: str
    email: str
    message: str

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Name cannot be empty")
        return v.strip()

    @field_validator("message")
    @classmethod
    def message_not_empty(cls, v: str) -> str:
        if len(v.strip()) < 10:
            raise ValueError("Message must be at least 10 characters")
        return v.strip()


class ContactMessageOut(BaseModel):
    id: int
    name: str
    email: str
    message: str
    is_read: bool
    created_at: datetime

    model_config = {"from_attributes": True}


# ── Visitor ───────────────────────────────────────────────────────────────────
class VisitorTrackRequest(BaseModel):
    page: str


class VisitorStatOut(BaseModel):
    date: str
    page: str
    visit_count: int

    model_config = {"from_attributes": True}
