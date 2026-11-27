"""Contact router."""
from typing import List
from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_contact
from app.middleware.rate_limit import limiter
from app.routers.auth import require_admin
from app.schemas import ContactMessageCreate, ContactMessageOut

router = APIRouter()


@router.post("/", response_model=ContactMessageOut)
@limiter.limit("5/hour")
async def submit_contact(
    request: Request,
    payload: ContactMessageCreate,
    db: AsyncSession = Depends(get_db),
):
    """Submit a contact message (rate-limited: 5 per hour per IP)."""
    return await crud_contact.create(db, payload.model_dump())


@router.get("/", response_model=List[ContactMessageOut], dependencies=[Depends(require_admin)])
async def list_messages(db: AsyncSession = Depends(get_db)):
    return await crud_contact.get_all(db)


@router.patch("/{msg_id}/read", dependencies=[Depends(require_admin)])
async def mark_read(msg_id: int, db: AsyncSession = Depends(get_db)):
    msg = await crud_contact.get(db, msg_id)
    if msg:
        await crud_contact.update(db, msg, {"is_read": True})
    return {"message": "Marked as read"}
