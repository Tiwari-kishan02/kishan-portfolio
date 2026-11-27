"""Skills router."""
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_skill
from app.routers.auth import require_admin
from app.schemas import SkillCreate, SkillOut, SkillUpdate
from app.models import Skill

router = APIRouter()


@router.get("/", response_model=List[SkillOut])
async def list_skills(db: AsyncSession = Depends(get_db)):
    return await crud_skill.get_all(db, limit=200)


@router.post("/", response_model=SkillOut, dependencies=[Depends(require_admin)])
async def create_skill(payload: SkillCreate, db: AsyncSession = Depends(get_db)):
    return await crud_skill.create(db, payload.model_dump())


@router.put("/{skill_id}", response_model=SkillOut, dependencies=[Depends(require_admin)])
async def update_skill(skill_id: int, payload: SkillUpdate, db: AsyncSession = Depends(get_db)):
    skill = await crud_skill.get(db, skill_id)
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    return await crud_skill.update(db, skill, payload.model_dump())


@router.delete("/{skill_id}", dependencies=[Depends(require_admin)])
async def delete_skill(skill_id: int, db: AsyncSession = Depends(get_db)):
    deleted = await crud_skill.delete(db, skill_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Skill not found")
    return {"message": "Skill deleted"}
