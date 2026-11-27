"""Visitor stats router."""
from typing import List
from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_visitor
from app.middleware.rate_limit import limiter
from app.routers.auth import require_admin
from app.schemas import VisitorStatOut, VisitorTrackRequest

router = APIRouter()


@router.post("/track")
@limiter.limit("30/minute")
async def track_visit(
    request: Request,
    payload: VisitorTrackRequest,
    db: AsyncSession = Depends(get_db),
):
    """Track a page visit (rate-limited)."""
    await crud_visitor.track(db, payload.page)
    return {"tracked": True}


@router.get("/", response_model=List[VisitorStatOut], dependencies=[Depends(require_admin)])
async def get_stats(db: AsyncSession = Depends(get_db)):
    """Return all visitor stats for admin dashboard."""
    return await crud_visitor.get_all(db) if hasattr(crud_visitor, 'get_all') else []
