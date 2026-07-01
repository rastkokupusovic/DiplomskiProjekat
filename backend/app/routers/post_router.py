from fastapi import APIRouter,Depends,HTTPException
from app.services.post_service import count_likes,count_comments_by_post
from uuid import UUID
from app.db.db import db
from app.auth.auth import get_current_user
router= APIRouter(prefix="/posts",tags=["posts"])

@router.get("/count_likes_of_posts")
async def get_number_of_likes(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await count_likes(post_id,session)
@router.get("/count_comments_of_posts")
async def get_number_of_comments(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await count_comments_by_post(post_id,session)