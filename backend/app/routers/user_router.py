from fastapi import APIRouter, Depends, HTTPException, UploadFile, File,Form
from uuid import UUID
from app.models.user import UserCreate,UserProfile,UserLogin,Following,EditDetails,PasswordD
from app.models.book import CreateBook,ReadBook,GetBook
from app.models.post import CreatePost
from app.models.review import CreateReview
from app.models.comment import CreateComment
from app.models.book_status import BookStatus
from app.services.notification_service import get_notifications,get_notifications_navbar,deleteNotifications
from app.services.review_service import create_review_to_book,get_reviews_by_user,get_reviews_by_user_for_one_book,editReview,get_reviews_by_id
from app.services.post_service import (
create_post,get_posts_by_userId,following_user_posts,like_post,unlike_post,create_comment,
create_comment_to_comment,read_comments_for_post,delete_post,delete_comment,delete_post_by_admin,delete_comment_by_admin,post_liked_by_user,edit_post,allPosts)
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
    status_of_books,
    how_much_he_read,
    get_user,
    list_of_followers,
    list_following,
    like_comment,
    status_of_book_byUser,
    unlike_comment,
    userFollowing,
    userFollowingUser,
    change_password,
    deactivation,
    is_user_active,
    activation,
    following_of_follower,
    top_readers,
    searchUser,
    checkPassowrd,
    upload_profile_photo,
    count_of_users,
    count_of_deactivated_users,
    getAllUsers,
    giveAdminRole,
    suspensionAccount,
    getReason,
    deleteSuspensionAccount,
    getUsersByActivity
    

    
)
from app.auth.auth import (
   create_token,
   get_current_user,
   get_current_role,
   get_admin,
   

)
from app.db.db import db
router= APIRouter(prefix="/users",tags=["users"])

@router.post("/registration")
async def create_user(user:UserCreate,session=Depends(db.get_session)):
    created = await registration(user.first_name,user.last_name,user.username,user.gmail,user.birth_date,user.role,user.password,user.password2,user.bio,session)
    return {"createad":created}
@router.get("/users")  
async def get_list_users(session=Depends(db.get_session)):
    return {
        "users":await get_users(session)
    }
@router.get("/get_user")
async def get_user_by_id(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
            return await get_user(user_id,session)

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
async def numbers_of_following(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
        return await number_of_following(user_id,session)
        
@router.get("/number_of_followers")
async def numbers_of_follower(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
        return await number_of_followers(user_id,session)
        
@router.post("/change_status_of_book")
async def change_status(book_id:UUID,status:BookStatus,current_user=Depends(get_current_user),session=Depends(db.get_session)):
      return {
            "status":await connection_with_book(current_user,book_id,status,session)
      }
@router.get("/get_status_of_books")
async def status_books(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return await status_of_books(user_id,session)
      
@router.post("/add_review_to_book")
async def create_review(review:CreateReview,book_id:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
      return await  create_review_to_book(current_user,review.description,review.rate,book_id,session)

      
@router.get("/get_reviews_by_user")
async def get_reviews_byUser(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
    return await get_reviews_by_user(user_id,session)
@router.get("/how_much_he_have_read")
async def count_have_read(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
      return {
            "count":await how_much_he_read(user_id,session)
      }

@router.post("/create_post")
async def new_post(text_post:str =Form(...),file: UploadFile | None = File(None),current_user=Depends(get_current_user),session=Depends(db.get_session)):

            return {
                  "post":await create_post(current_user,text_post,file,session)       
            }, 


@router.get("/get_post_by_userId")
async def get_posts_by_user_id(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
            return await get_posts_by_userId(current_user,user_id,session)
            
@router.get("/get_post_by_following_users")
async def get_posts_by_following(user_id=Depends(get_current_user),session=Depends(db.get_session)):
            return await following_user_posts(user_id,session)
            
@router.get("/get_followers")
async def get_followers_list(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return await list_of_followers(user_id,session)
       
@router.get("/get_following")
async def get_following_list(user_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
      
             return await list_following(user_id,session)
      
@router.post("/like_post")
async def likePost(post_id:UUID,user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return  await like_post(user_id,post_id,session)
       
@router.delete("/unlike_post")
async def unlikePost(post_id:UUID,user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return {
              "deleted":await unlike_post(user_id,post_id,session)
       }
@router.post("/post_comment_to_post")
async def create_comment_to_post(comment:CreateComment,post_id:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await create_comment(current_user,post_id,comment.text_com,comment.photo,session)
       
@router.post("/post_comment_to_comment")
async def create_comment_to_c(comment:CreateComment,comment_id:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return {
              "comment":await create_comment_to_comment(current_user,comment.text_com,comment.photo,comment_id,session)
       }
@router.get("/get_comments_for_post")
async def ents(post_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return  await read_comments_for_post(post_id,current_user,session)
       
@router.post("/like_comment")
async def likeComment(comment_id:UUID,user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return  await like_comment(user_id,comment_id,session)
       
@router.delete("/unlike_comment")
async def unlikeComment(comment_id:UUID,user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return {
              "deleted":await unlike_comment(user_id,comment_id,session)
       }
@router.delete("/delete_post")
async def DeletePost(post_id:UUID,user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return {
              "deleted":await delete_post(post_id,user_id,session)
       }
@router.delete("/delete_comment")
async def DeleteComment(comment_id:UUID,user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return {
              "deleted":await delete_comment(comment_id,user_id,session)
       }
@router.delete("/delete_post_by_admin")
async def DeletePostByAdmin(post_id:UUID,current_role = Depends(get_admin),session=Depends(db.get_session)):
       return {
              "deleted":await delete_post_by_admin(post_id,session)
       }
@router.delete("/delete_comment_by_admin")
async def DeleteCommentByAdmin(comment_id:UUID,current_role = Depends(get_admin),session=Depends(db.get_session)):
       return {
              "deleted":await delete_comment_by_admin(comment_id,session)
       }
@router.get("/is_liked")
async def post_liked(post_id:UUID,session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return {"status":await  post_liked_by_user(current_user,post_id,session)}
@router.get("/get_review_by_book")
async def get_review_by_book_user(book_id:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await  get_reviews_by_user_for_one_book(current_user,book_id,session)
@router.get("/get_status_by_book_and_user")
async def get_status_by_book_and_user(book_id:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await   status_of_book_byUser(book_id,current_user,session)
@router.get("/does_user_follow")
async def does_user_follow(current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await list_following(current_user,session)
@router.get("/does_user_follow_this_user")
async def does_user_follow_this_user(user_id,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await userFollowingUser(current_user,user_id,session)
@router.post("/change_password")
async def newPassword(newPassword,newPassword2,current_password,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await change_password(current_user,current_password,newPassword,newPassword2,session)
@router.post("/deactivation_account")
async def deactivation_acount(dp:PasswordD,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await deactivation(current_user,dp.password,session)
@router.get("/active_user")
async def active_user(user_id:UUID,session=Depends(db.get_session)):
       return await is_user_active(user_id,session)
@router.post("/activation_account")
async def activation_account(user: UserLogin,session=Depends(db.get_session)):
       return await activation(user.username,user.password,session)
@router.get("/mutuals")
async def mutuals(current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await following_of_follower(current_user,session)
@router.get("/top_readers_books")
async def top_readers_books(session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return await top_readers(session)
@router.get("/search_user")
async def search_user(full_name:str,session=Depends(db.get_session),current_user=Depends(get_current_user)):
       return await searchUser(full_name,session)
@router.patch("/edit_post")
async def post_edit(text_post:str=Form(...),post_id:UUID=Form(...),file: UploadFile | None = File(None),current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await edit_post(current_user,text_post,file,post_id,session) 
@router.patch("/edit_review")
async def review_edit(review_id:UUID,description:str,rate:float,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await editReview(current_user,review_id,rate,description,session)
@router.get("/check_password")
async def password_check(password:str,current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return {'isCorrect':await checkPassowrd(current_user,password,session)}
@router.post("/upload_profile_photo")
async def upload_photo_profile(file:UploadFile=File(...),user_id=Depends(get_current_user),session=Depends(db.get_session)):
       return await upload_profile_photo(user_id,file,session)
@router.get("/getNotifications")
async def notification_get(current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await get_notifications(current_user,session)
@router.get("/getNotificationsNavbar")
async def notification_get_nav(current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await get_notifications_navbar(current_user,session)

@router.delete("/deleteAllNotifications")
async def deleteAllNotifications(current_user=Depends(get_current_user),session=Depends(db.get_session)):
       return await deleteNotifications(current_user,session)
@router.get("/getCountOfUsers")
async def get_count_of_users(current_user=Depends(get_admin),session=Depends(db.get_session)):
       return {"numberOfUsers":await count_of_users(session)}
@router.get("/getCountOfDeactivatedUsers")
async def get_count_of_deactivated_users(current_user=Depends(get_admin),session=Depends(db.get_session)):
       return {"numberOfDeactivatedUsers":await count_of_deactivated_users(session)}
@router.get("/getAllUsers")
async def get_all_users(current_user=Depends(get_admin),session=Depends(db.get_session)):
       return await getAllUsers(session)
@router.patch("/giveAdminRole")
async def giveAdmin(user_id:UUID,current_user=Depends(get_admin),session=Depends(db.get_session)):
       return await giveAdminRole(user_id,session)
@router.get("/all_post")
async def all_post_for_admin(current_user=Depends(get_current_user),role=Depends(get_admin),session=Depends(db.get_session)):
       return await allPosts(current_user,session)
@router.post("/suspened_user")
async def suspend_user(reason:str,user_id:UUID,admin=Depends(get_current_user),position=Depends(get_admin),session=Depends(db.get_session)):
       return await suspensionAccount(user_id,admin,reason,session)
@router.get("/getReasonSuspension")
async def getReasonSuspension(username,session=Depends(db.get_session)):
       return await getReason(username,session)
@router.delete("/deleteSuspensionAccount")
async def delete_suspension(user_id:UUID,admin=Depends(get_current_user),position=Depends(get_admin),session=Depends(db.get_session)):
       return await deleteSuspensionAccount(user_id,admin,session)
@router.get("/searchByActivity")
async def searchByActivity(activity,session):
       return await getUsersByActivity(activity,session)