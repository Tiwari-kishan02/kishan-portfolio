"""Projects router."""
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_project
from app.routers.auth import require_admin
from app.schemas import ProjectCreate, ProjectOut, ProjectUpdate

router = APIRouter()


@router.get("/", response_model=List[ProjectOut])
async def list_projects(db: AsyncSession = Depends(get_db)):
    return await crud_project.get_all(db)


@router.get("/featured", response_model=List[ProjectOut])
async def list_featured(db: AsyncSession = Depends(get_db)):
    return await crud_project.get_featured(db)


@router.get("/{slug}", response_model=ProjectOut)
async def get_project(slug: str, db: AsyncSession = Depends(get_db)):
    project = await crud_project.get_by_slug(db, slug)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.post("/", response_model=ProjectOut, dependencies=[Depends(require_admin)])
async def create_project(payload: ProjectCreate, db: AsyncSession = Depends(get_db)):
    existing = await crud_project.get_by_slug(db, payload.slug)
    if existing:
        raise HTTPException(status_code=400, detail="Slug already exists")
    return await crud_project.create(db, payload.model_dump())


@router.put("/{slug}", response_model=ProjectOut, dependencies=[Depends(require_admin)])
async def update_project(slug: str, payload: ProjectUpdate, db: AsyncSession = Depends(get_db)):
    project = await crud_project.get_by_slug(db, slug)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return await crud_project.update(db, project, payload.model_dump())


@router.delete("/{slug}", dependencies=[Depends(require_admin)])
async def delete_project(slug: str, db: AsyncSession = Depends(get_db)):
    project = await crud_project.get_by_slug(db, slug)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    await crud_project.delete(db, project.id)
    return {"message": "Project deleted"}
