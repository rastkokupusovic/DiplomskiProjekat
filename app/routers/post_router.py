from fastapi import APIRouter,Depends,HTTPException
from app.services.post_service import count_likes
from uuid import UUID
from app.db.db import db

router= APIRouter(prefix="/posts",tags=["posts"])

@router.get("/count_likes_of_posts")
async def get_number_of_likes(post_id,session=Depends(db.get_session)):
    return await count_likes(post_id,session)
