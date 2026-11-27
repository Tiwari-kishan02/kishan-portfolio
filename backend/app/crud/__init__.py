"""Generic CRUD base and entity-specific CRUD helpers."""
from datetime import datetime, timezone
from typing import Any, Generic, List, Optional, Type, TypeVar

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import Base

ModelType = TypeVar("ModelType", bound=Base)


class CRUDBase(Generic[ModelType]):
    """Generic CRUD operations for any SQLAlchemy model."""

    def __init__(self, model: Type[ModelType]):
        self.model = model

    async def get(self, db: AsyncSession, id: int) -> Optional[ModelType]:
        result = await db.execute(select(self.model).where(self.model.id == id))  # type: ignore
        return result.scalar_one_or_none()

    async def get_all(self, db: AsyncSession, skip: int = 0, limit: int = 100) -> List[ModelType]:
        result = await db.execute(select(self.model).offset(skip).limit(limit))
        return list(result.scalars().all())

    async def create(self, db: AsyncSession, obj_in: dict[str, Any]) -> ModelType:
        db_obj = self.model(**obj_in)  # type: ignore
        db.add(db_obj)
        await db.flush()
        await db.refresh(db_obj)
        return db_obj

    async def update(self, db: AsyncSession, db_obj: ModelType, obj_in: dict[str, Any]) -> ModelType:
        for field, value in obj_in.items():
            if hasattr(db_obj, field):
                setattr(db_obj, field, value)
        if hasattr(db_obj, "updated_at"):
            setattr(db_obj, "updated_at", datetime.now(timezone.utc))
        db.add(db_obj)
        await db.flush()
        await db.refresh(db_obj)
        return db_obj

    async def delete(self, db: AsyncSession, id: int) -> bool:
        obj = await self.get(db, id)
        if obj:
            await db.delete(obj)
            await db.flush()
            return True
        return False


# ── Specialised CRUD ──────────────────────────────────────────────────────────
from app.models import Project, Skill, Certification, DSATopic, AWSLearning, LearningStatus, BlogPost, ContactMessage, VisitorStat


class CRUDProject(CRUDBase[Project]):
    async def get_by_slug(self, db: AsyncSession, slug: str) -> Optional[Project]:
        result = await db.execute(select(Project).where(Project.slug == slug))
        return result.scalar_one_or_none()

    async def get_featured(self, db: AsyncSession) -> List[Project]:
        result = await db.execute(
            select(Project).where(Project.is_featured == True).order_by(Project.sort_order)
        )
        return list(result.scalars().all())


class CRUDBlog(CRUDBase[BlogPost]):
    async def get_by_slug(self, db: AsyncSession, slug: str) -> Optional[BlogPost]:
        result = await db.execute(select(BlogPost).where(BlogPost.slug == slug))
        return result.scalar_one_or_none()

    async def get_published(self, db: AsyncSession) -> List[BlogPost]:
        result = await db.execute(
            select(BlogPost).where(BlogPost.published == True).order_by(BlogPost.created_at.desc())
        )
        return list(result.scalars().all())


class CRUDLearning:
    async def get_status(self, db: AsyncSession) -> Optional[LearningStatus]:
        result = await db.execute(select(LearningStatus).limit(1))
        return result.scalar_one_or_none()

    async def get_dsa_topics(self, db: AsyncSession) -> List[DSATopic]:
        result = await db.execute(select(DSATopic).order_by(DSATopic.sort_order))
        return list(result.scalars().all())

    async def get_aws_services(self, db: AsyncSession) -> List[AWSLearning]:
        result = await db.execute(select(AWSLearning).order_by(AWSLearning.sort_order))
        return list(result.scalars().all())


class CRUDVisitor:
    async def track(self, db: AsyncSession, page: str) -> VisitorStat:
        from datetime import date
        today = date.today().isoformat()
        result = await db.execute(
            select(VisitorStat).where(VisitorStat.date == today, VisitorStat.page == page)
        )
        stat = result.scalar_one_or_none()
        if stat:
            stat.visit_count += 1
            db.add(stat)
            await db.flush()
            await db.refresh(stat)
            return stat
        else:
            new_stat = VisitorStat(date=today, page=page, visit_count=1)
            db.add(new_stat)
            await db.flush()
            await db.refresh(new_stat)
            return new_stat


# Instantiate CRUD helpers for injection
crud_project = CRUDProject(Project)
crud_skill = CRUDBase(Skill)
crud_cert = CRUDBase(Certification)
crud_dsa = CRUDBase(DSATopic)
crud_aws = CRUDBase(AWSLearning)
crud_blog = CRUDBlog(BlogPost)
crud_contact = CRUDBase(ContactMessage)
crud_learning = CRUDLearning()
crud_visitor = CRUDVisitor()
