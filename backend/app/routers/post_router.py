from fastapi import APIRouter,Depends,HTTPException
from app.services.post_service import deletePostByAdmin,getCountOfPosts,count_likes,count_comments_by_post,get_post_byId,get_list_of_likes,get_post_byId_for_notifications,getCountOfDeletedPosts
from uuid import UUID
from app.db.db import db
from app.auth.auth import get_current_user,get_admin

router= APIRouter(prefix="/posts",tags=["posts"])

@router.get("/count_likes_of_posts")
async def get_number_of_likes(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await count_likes(post_id,session)
@router.get("/count_comments_of_posts")
async def get_number_of_comments(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await count_comments_by_post(post_id,session)
@router.get('/get_post_by_id')
async def get_post_by_id(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await get_post_byId(post_id,session)
@router.get("/get_list_of_likes_by_post")
async def get_list_of_likes_post(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await get_list_of_likes(post_id,session)
@router.get("/get_post_by_id_notifications")
async def get_post_by_id_notifications(post_id,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await get_post_byId_for_notifications(post_id,current_user,session)

@router.get("/get_number_of_posts")
async def get_number_of_posts(session=Depends(db.get_session),current_user=Depends(get_admin)):
    return {"number_of_posts":await getCountOfPosts(session)}
@router.post("/deletePostByAdmin")
async def postDeleteByAdmin(postId,reason,session=Depends(db.get_session),adminId=Depends(get_current_user),rola=Depends(get_admin)):
    return await deletePostByAdmin(adminId,postId,reason,session)
@router.get("/get_number_of_deleted_posts")
async def get_number_of_posts_deleted(session=Depends(db.get_session),current_user=Depends(get_admin)):
    return {"number_of_deleted_posts":await getCountOfDeletedPosts(session)}