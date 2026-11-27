"""Certifications router."""
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_cert
from app.routers.auth import require_admin
from app.schemas import CertificationCreate, CertificationOut

router = APIRouter()


@router.get("/", response_model=List[CertificationOut])
async def list_certifications(db: AsyncSession = Depends(get_db)):
    return await crud_cert.get_all(db)


@router.post("/", response_model=CertificationOut, dependencies=[Depends(require_admin)])
async def create_certification(payload: CertificationCreate, db: AsyncSession = Depends(get_db)):
    return await crud_cert.create(db, payload.model_dump())


@router.put("/{cert_id}", response_model=CertificationOut, dependencies=[Depends(require_admin)])
async def update_certification(cert_id: int, payload: CertificationCreate, db: AsyncSession = Depends(get_db)):
    cert = await crud_cert.get(db, cert_id)
    if not cert:
        raise HTTPException(status_code=404, detail="Certification not found")
    return await crud_cert.update(db, cert, payload.model_dump())


@router.delete("/{cert_id}", dependencies=[Depends(require_admin)])
async def delete_certification(cert_id: int, db: AsyncSession = Depends(get_db)):
    deleted = await crud_cert.delete(db, cert_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Certification not found")
    return {"message": "Deleted"}
