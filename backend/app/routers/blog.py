"""Blog router."""
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.crud import crud_blog
from app.routers.auth import require_admin
from app.schemas import BlogPostCreate, BlogPostOut, BlogPostSummary, BlogPostUpdate

router = APIRouter()


@router.get("/", response_model=List[BlogPostSummary])
async def list_blog_posts(db: AsyncSession = Depends(get_db)):
    """Return published posts for the public."""
    return await crud_blog.get_published(db)


@router.get("/all", response_model=List[BlogPostSummary], dependencies=[Depends(require_admin)])
async def list_all_posts(db: AsyncSession = Depends(get_db)):
    """Return all posts (including drafts) for admin."""
    return await crud_blog.get_all(db)


@router.get("/{slug}", response_model=BlogPostOut)
async def get_blog_post(slug: str, db: AsyncSession = Depends(get_db)):
    post = await crud_blog.get_by_slug(db, slug)
    if not post or (not post.published):
        raise HTTPException(status_code=404, detail="Post not found")
    return post


@router.post("/", response_model=BlogPostOut, dependencies=[Depends(require_admin)])
async def create_post(payload: BlogPostCreate, db: AsyncSession = Depends(get_db)):
    existing = await crud_blog.get_by_slug(db, payload.slug)
    if existing:
        raise HTTPException(status_code=400, detail="Slug already exists")
    return await crud_blog.create(db, payload.model_dump())


@router.put("/{slug}", response_model=BlogPostOut, dependencies=[Depends(require_admin)])
async def update_post(slug: str, payload: BlogPostUpdate, db: AsyncSession = Depends(get_db)):
    post = await crud_blog.get_by_slug(db, slug)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return await crud_blog.update(db, post, payload.model_dump())


@router.delete("/{slug}", dependencies=[Depends(require_admin)])
async def delete_post(slug: str, db: AsyncSession = Depends(get_db)):
    post = await crud_blog.get_by_slug(db, slug)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    await crud_blog.delete(db, post.id)
    return {"message": "Post deleted"}
