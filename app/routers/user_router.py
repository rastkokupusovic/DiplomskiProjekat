from fastapi import APIRouter,Depends,HTTPException
from uuid import UUID
from app.models.user import UserCreate,UserProfile,UserLogin,Following,EditDetails
from app.models.book import CreateBook,ReadBook,GetBook
from app.models.book_status import BookStatus
from app.services.user_service import (
    registration,
    get_users,
    authenticate,
    start_following,
    get_details,
    edit_details,
    stop_following,
    number_of_following,
    number_of_followers,
    connection_with_book,
    status_of_books
)
from app.auth.auth import (
   create_token,
   get_current_user
)
from app.db.db import db
router= APIRouter(prefix="/users",tags=["users"])

@router.post("/registration")
async def create_user(user:UserCreate,session=Depends(db.get_session)):
    created = await registration(user.id,user.first_name,user.last_name,user.username,user.gmail,user.birth_date,user.role,user.password,user.photo,user.bio,user.is_active,session)
    return {"createad":created}
@router.get("/users")
async def get_list_users(session=Depends(db.get_session)):
    return {
        "users":await get_users(session)
    }

@router.post("/login")
async def login(user: UserLogin, session=Depends(db.get_session)):
    auth_user = await authenticate(user.username, user.password, session)

    if not auth_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"sub": auth_user['id'], "role": auth_user['role']})
    return {"access_token": token,"token_type":"bearer"}
@router.post("/follow")
async def follow(user_to_follow:UUID,current_user=Depends(get_current_user),
                 session=Depends(db.get_session)):
            if current_user == user_to_follow:
                  raise HTTPException(400,"You can't follow yourself")
            result = await start_following(current_user,user_to_follow,session)
           
            if not result:
                  raise HTTPException(status_code=404,detail="user not found")
            
            return result

@router.get("/details")
async def details(current_user=Depends(get_current_user),session=Depends(db.get_session)):
        return {
              "details":await get_details(current_user,session)
         }
@router.patch("/update_details")
async def update_details(details:EditDetails,current_user=Depends(get_current_user),session=Depends(db.get_session)):
      return {
            "update_details":await edit_details(details,current_user,session)
      }
@router.delete("/stop_following")
async def stop_follow(user_to_stop_following:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
      result = await stop_following(current_user,user_to_stop_following,session)

      return result
@router.get("/number_of_following")
async def numbers_of_following(username:str,session=Depends(db.get_session)):
        return {
              "number_of_following":await number_of_following(username,session)
        }
@router.get("/number_of_followers")
async def numbers_of_follower(username:str,session=Depends(db.get_session)):
        return {
              "number_of_followers":await number_of_followers(username,session)
        }
@router.post("/change_status_of_book")
async def change_status(book_id:UUID,status:BookStatus,current_user=Depends(get_current_user),session=Depends(db.get_session)):
      return {
            "status":await connection_with_book(current_user,book_id,status,session)
      }
@router.get("/get_status_of_books")
async def status_books(username:str,session=Depends(db.get_session)):
      return {
            "status":await status_of_books(username,session)
      }