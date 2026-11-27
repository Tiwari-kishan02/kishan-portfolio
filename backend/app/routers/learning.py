"""Learning router (DSA topics, AWS services, overall status)."""
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_learning, crud_dsa, crud_aws
from app.routers.auth import require_admin
from app.schemas import (
    DSATopicCreate, DSATopicOut, DSATopicUpdate,
    LearningStatusOut, LearningStatusUpdate, AWSLearningOut
)
from app.models import LearningStatus

router = APIRouter()


@router.get("/", response_model=LearningStatusOut)
async def get_learning(db: AsyncSession = Depends(get_db)):
    """Return full learning overview including DSA topics and AWS services."""
    status = await crud_learning.get_status(db)
    if not status:
        raise HTTPException(status_code=404, detail="Learning data not seeded yet")
    dsa_topics = await crud_learning.get_dsa_topics(db)
    aws_services = await crud_learning.get_aws_services(db)
    return LearningStatusOut(
        total_problems_solved=status.total_problems_solved,
        aws_target_date=status.aws_target_date,
        aws_overall_status=status.aws_overall_status,
        dsa_topics=[DSATopicOut.model_validate(t) for t in dsa_topics],
        aws_services=[AWSLearningOut.model_validate(s) for s in aws_services],
        updated_at=status.updated_at,
    )


@router.patch("/status", dependencies=[Depends(require_admin)])
async def update_learning_status(payload: LearningStatusUpdate, db: AsyncSession = Depends(get_db)):
    status = await crud_learning.get_status(db)
    if not status:
        raise HTTPException(status_code=404, detail="Learning data not found")
    updates = {k: v for k, v in payload.model_dump().items() if v is not None}
    return await crud_dsa.update(db, status, updates)  # type: ignore


@router.get("/dsa", response_model=List[DSATopicOut])
async def list_dsa_topics(db: AsyncSession = Depends(get_db)):
    return await crud_learning.get_dsa_topics(db)


@router.put("/dsa/{topic_id}", response_model=DSATopicOut, dependencies=[Depends(require_admin)])
async def update_dsa_topic(topic_id: int, payload: DSATopicUpdate, db: AsyncSession = Depends(get_db)):
    topic = await crud_dsa.get(db, topic_id)
    if not topic:
        raise HTTPException(status_code=404, detail="DSA topic not found")
    return await crud_dsa.update(db, topic, payload.model_dump())


@router.get("/aws", response_model=List[AWSLearningOut])
async def list_aws_services(db: AsyncSession = Depends(get_db)):
    return await crud_learning.get_aws_services(db)
