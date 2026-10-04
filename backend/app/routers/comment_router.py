from fastapi import APIRouter,Depends,HTTPException
from uuid import UUID
from app.db.db import db
from app.services.comment_service import count_likes,getCountOfComments,getCommentById,deleteCommentByAdmin,getCountOfDeletedComments
from app.auth.auth import get_current_user,get_admin
router= APIRouter(prefix="/comments",tags=["comments"])

@router.get("/count_likes_of_comments")
async def get_number_of_likes(comment_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await count_likes(comment_id,session)

@router.get("/number_of_comments")
async def get_number_of_comments(session=Depends(db.get_session),current_user=Depends(get_admin)):
    return  {"number_of_comments": await getCountOfComments(session)}

@router.get("/getCommentById")
async def getComment(comment_id,session=Depends(db.get_session)):
    return await getCommentById(comment_id,session)
@router.post("/deleteCommentByAdmin")
async def deletedCommentByAdmin(comment_id,reason,adminId=Depends(get_current_user),session=Depends(db.get_session),userCurrent=Depends(get_admin)):
    return await deleteCommentByAdmin(adminId,comment_id,reason,session)
@router.get("/number_of_deleted_comments")
async def get_number_of_deleted_comments(session=Depends(db.get_session),current_user=Depends(get_admin)):
    return  {"number_of_deleted_comments": await getCountOfDeletedComments(session)}