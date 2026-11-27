"""SQLAlchemy ORM models for all portfolio entities."""
from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text, Float
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


# ── Project ───────────────────────────────────────────────────────────────────
class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    tagline: Mapped[str] = mapped_column(String(300))
    description: Mapped[str] = mapped_column(Text)
    problem_statement: Mapped[str] = mapped_column(Text, nullable=True)
    tech_stack: Mapped[str] = mapped_column(Text)        # JSON array string
    features: Mapped[str] = mapped_column(Text)          # JSON array string
    challenges: Mapped[str] = mapped_column(Text, nullable=True)
    live_url: Mapped[str] = mapped_column(String(500), nullable=True)
    github_url: Mapped[str] = mapped_column(String(500), nullable=True)
    category: Mapped[str] = mapped_column(String(50))    # web|ai|security|game
    status: Mapped[str] = mapped_column(String(50), default="completed")  # completed|in-progress
    is_featured: Mapped[bool] = mapped_column(Boolean, default=False)
    sort_order: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


# ── Skill ─────────────────────────────────────────────────────────────────────
class Skill(Base):
    __tablename__ = "skills"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(100))
    category: Mapped[str] = mapped_column(String(100))   # Programming|Database|Web|Tools & OS
    status: Mapped[str] = mapped_column(String(50))      # Proficient|Intermediate|Basic|Learning
    icon: Mapped[str] = mapped_column(String(100), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0)


# ── Certification ─────────────────────────────────────────────────────────────
class Certification(Base):
    __tablename__ = "certifications"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    issuer: Mapped[str] = mapped_column(String(200))
    issued_date: Mapped[str] = mapped_column(String(50), nullable=True)
    credential_url: Mapped[str] = mapped_column(String(500), nullable=True)
    badge_color: Mapped[str] = mapped_column(String(50), default="#FF9900")  # AWS orange
    sort_order: Mapped[int] = mapped_column(Integer, default=0)


# ── DSA Topic ─────────────────────────────────────────────────────────────────
class DSATopic(Base):
    __tablename__ = "dsa_topics"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(100))
    status: Mapped[str] = mapped_column(String(50), default="not-started")  # not-started|in-progress|completed
    problems_solved: Mapped[int] = mapped_column(Integer, default=0)
    target_problems: Mapped[int] = mapped_column(Integer, default=50)
    sort_order: Mapped[int] = mapped_column(Integer, default=0)


# ── AWS Learning ──────────────────────────────────────────────────────────────
class AWSLearning(Base):
    __tablename__ = "aws_learning"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    service_name: Mapped[str] = mapped_column(String(100))
    status: Mapped[str] = mapped_column(String(50), default="in-progress")
    sort_order: Mapped[int] = mapped_column(Integer, default=0)


# ── Overall Learning Status ───────────────────────────────────────────────────
class LearningStatus(Base):
    __tablename__ = "learning_status"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    total_problems_solved: Mapped[int] = mapped_column(Integer, default=0)
    aws_target_date: Mapped[str] = mapped_column(String(50), default="December 2026")
    aws_overall_status: Mapped[str] = mapped_column(String(100), default="In progress")
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


# ── Blog Post ─────────────────────────────────────────────────────────────────
class BlogPost(Base):
    __tablename__ = "blog_posts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(200), unique=True, index=True)
    title: Mapped[str] = mapped_column(String(300))
    excerpt: Mapped[str] = mapped_column(Text)
    content: Mapped[str] = mapped_column(Text)         # MDX content
    tags: Mapped[str] = mapped_column(Text, default="[]")  # JSON array
    published: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


# ── Contact Message ───────────────────────────────────────────────────────────
class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(200))
    email: Mapped[str] = mapped_column(String(300))
    message: Mapped[str] = mapped_column(Text)
    is_read: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


# ── Visitor Stats ─────────────────────────────────────────────────────────────
class VisitorStat(Base):
    __tablename__ = "visitor_stats"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    date: Mapped[str] = mapped_column(String(20), index=True)  # YYYY-MM-DD
    page: Mapped[str] = mapped_column(String(200))
    visit_count: Mapped[int] = mapped_column(Integer, default=1)
