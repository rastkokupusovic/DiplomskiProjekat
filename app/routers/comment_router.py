from fastapi import APIRouter,Depends,HTTPException
from uuid import UUID
from app.db.db import db
from app.services.comment_service import count_likes
router= APIRouter(prefix="/comments",tags=["comments"])

@router.get("/count_likes_of_comments")
async def get_number_of_likes(comment_id:UUID,session=Depends(db.get_session)):
    return await count_likes(comment_id,session)