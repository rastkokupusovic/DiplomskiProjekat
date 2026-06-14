from fastapi import APIRouter,Depends,HTTPException

from app.models.user import UserCreate,UserProfile
from app.services.user_service import (
    registration,
    get_users
)
from app.db.db import db
router= APIRouter(prefix="/users",tags=["users"])

@router.post("/registration")
async def create_user(user:UserCreate,session=Depends(db.get_session)):
    created = await registration(user.first_name,user.last_name,user.username,user.gmail,user.birth_date,user.role,user.password,user.photo,user.bio,user.is_active,session)
    return {"createad":created}
@router.get("/users")
async def get_list_users(session=Depends(db.get_session)):
    return {
        "users":await get_users(session)
    }


   