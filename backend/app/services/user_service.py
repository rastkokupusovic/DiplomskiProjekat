from datetime import date,datetime
from app.models.role import Role
from app.models.book_status import BookStatus
from app.services.notification_service import create_notification
from fastapi import APIRouter,Depends,HTTPException,File,UploadFile
from uuid import UUID
from time import timezone
import uuid
from app.db.db import s3
from app.auth.auth import hash_password,verify_password
async def registration(first_name:str,last_name:str,username:str,gmail:str,
                       birth_date:date,role:Role,password:str,password2,
                     bio:str,session):
            
            hash=hash_password(password)
            is_active=True
            joining_date =  datetime.now().astimezone()    
            user_id=str(uuid.uuid4())
            valid_email = await session.run(
                    """
                        MATCH (u:User{gmail:$gmail})
                        RETURN u    
                    """,
                    gmail = gmail
            )
            ve_r=await valid_email.single()
            if ve_r is not None:
                    raise HTTPException(400,"this gmail existing in database")
            valid_username = await session.run(
                    """
                        MATCH (u:User{username:$username})
                        RETURN u    
                    """,
                    username=username
            )
            ve_u=await valid_username.single()
            if ve_u is not None:
                   raise HTTPException(400,"this username existing in database")
            if await validation_password(password)==False:
                   raise HTTPException(400,"You need one upper and lower character and one digit and special characater")
            if password!=password2:
                   raise HTTPException(400,"You need same password")
            
            result = await session.run(
                    """CREATE (u:User {id:$id,first_name:$first_name,last_name:$last_name,username:$username,gmail:$gmail,birth_date:$birth_date,role:$role,password:$password,photo:null,bio:$bio,joining_date:$joining_date,is_active:$is_active})
                    RETURN u"""
                    ,
                    id=user_id,
                    first_name=first_name,
                    last_name=last_name,
                    username=username,
                    gmail=gmail,
                    birth_date=birth_date.isoformat(),
                    role=role, 
                    password=hash,

                    bio=bio,
                    joining_date=joining_date.isoformat(),
                    is_active=is_active

            )
            record=await result.single()
            user=record['u']
            return dict(user)

async def get_users(session):
                result = await session.run(
                        """
                        MATCH(u:User)
                        RETURN u.username  as user
                        """
                )
                return  [r['user'] async for r in result]

async def get_user(user_id,session):
        result = await session.run(
                """MATCH(u:User{id:$user_id})
                   OPTIONAL MATCH ()-[s:SUSPENSION]->(u)
                   WHERE u.is_active=true
                   WITH u,s is NOT NULL as isSuspended
                   RETURN u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.birth_date as birth_date,u.photo as photo,u.bio as bio,u.role as role,isSuspended
                
                """,
                user_id=str(user_id),
            
        )
        record = await result.single()
        photo=None
        if record['photo']!=None:
                photo=None
        if record['photo'] is not None:
                photo=f"http://localhost:9000/fotografije/{record['photo']}"
        return {
        "first_name": record["first_name"],
        "last_name": record["last_name"],
        "username": record["username"],
        "gmail": record["gmail"],
        "birth_date": record["birth_date"],
        "photo": photo,
        "role":record["role"],
        "bio": record["bio"],
        "isSuspended":record['isSuspended']
        }
async def authenticate(username:str,password: str,session):

        result = await session.run(
                """
                OPTIONAL MATCH ()-[s:SUSPENSION]->(u:User{username:$username})
                RETURN  s.reason as reason
                """,
                username=username
        )
        record = await result.single()
        
        if record is not None and record["reason"] is not None:
                raise HTTPException(status_code=403, detail="You are suspended")
        
        result  = await session.run(
            "MATCH(u:User {username:$username}) RETURN u.id  as id,u.password as password,u.role as role,u.is_active as is_active",
             username = username
        )
        record = await result.single()

        if record['is_active']==False:
                raise HTTPException(403,"This account is not active")


        result  = await session.run(
            "MATCH(u:User {username:$username}) RETURN u.id  as id,u.password as password,u.role as role",
             username = username
        )
        record  = await result.single()
       
        if not record:
                raise HTTPException(401, "username or password are not correct")
        if not verify_password(password,record["password"]):
              raise HTTPException(401, "username or password are not correct")
 
        return {
                "id":record['id'],
                "role":record["role"]
        }
async def start_following(id1:UUID,id2:UUID,session):
        result = await session.run(
                """
                MATCH(a:User {id:$id1})
                MATCH(b:User {id:$id2})
                WHERE a.id <>b.id
                MERGE(a)-[:FOLLOWING]->(b)
                RETURN a.username as a,b.username as b,a.is_active as a_is_active,b.is_active as b_is_active
                """,
                id1=str(id1),
                id2=str(id2)
        )
        record = await result.single()
        if not record:
                return None
        if record['a_is_active']==False or record['b_is_active']==False:
                raise HTTPException(401,"user mora biti aktivan")
        if id1 !=id2:
                await create_notification(sender_id=id1,user_id=id2,notification_type="start_follow",session=session)   
        return {
                "user1":record["a"],
                "user2":record["b"]
        }
async def get_details(id:UUID,session):
        result = await session.run (
                """
                MATCH(u:User{id:$id})
                RETURN u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.birth_date as birth_date,u.photo as photo,u.bio as bio
                """,
                id=id
        
        )
        record  = await result.single()
        if not record:
                return None

        return {
        "first_name": record["first_name"],
        "last_name": record["last_name"],
        "username": record["username"],
        "gmail": record["gmail"],
        "birth_date": record["birth_date"],
        "photo": record["photo"],
        "bio": record["bio"],
    }
async def edit_details(details,current_user,session):
        
        valid_email = await session.run(
                            """
                                MATCH (u:User{gmail:$gmail})
                                RETURN u.gmail as gmail,u.id as id
                            """,
                            gmail = details.gmail
                    )
        ve_r=await valid_email.single()
        if ve_r is not None and ve_r['id'] !=current_user:
                            raise HTTPException(400,"this gmail existing in database")
        valid_username = await session.run(
                            """
                                MATCH (u:User{username:$username})
                                RETURN u.username as username,u.id as id
                            """,
                            username=details.username
                    )
        ve_u=await valid_username.single()
        if ve_u is not None and ve_u['id'] != current_user:
                           raise HTTPException(400,"this username existing in database")




        result = await session.run(
                """
                MATCH (u:User {id:$id}) 
                SET u.first_name = $first_name,
                u.last_name = $last_name,
                u.username=$username,
                u.gmail = $gmail,
                u.birth_date = $birth_date,
                u.bio = $bio
                RETURN u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.birth_date as birth_date,u.photo as photo,u.bio as bio
                """,
                id=current_user,
                first_name = details.first_name,
                last_name = details.last_name,
                username = details.username,
                gmail = details.gmail,
                birth_date= details.birth_date.isoformat(),
                
                bio = details.bio
        )
        record = await result.single()

        return {
        "first_name": record["first_name"],
        "last_name": record["last_name"],
        "username": record["username"],
        "gmail": record["gmail"],
        "birth_date": record["birth_date"],
        "photo": record["photo"],
        "bio": record["bio"],
    }

async def stop_following(id1:UUID,id2:UUID,session):
        result = await session.run(
                """
                MATCH (u:User{id:$id1})-[r:FOLLOWING]->(u2:User{id:$id2})
                DELETE r
                """,
                id1=str(id1),
                id2=str(id2)
        )
        return {"deleted"}

async def number_of_following(id:UUID,session):
        result = await session.run(
                """
                MATCH (u:User{id:$id})-[ :FOLLOWING]->( uk:User)
                WHERE uk.is_active = true
                RETURN count(*)
                """,
                id=str(id)

        )
        record=await result.single()

        return record
async def number_of_followers(id:UUID,session):
        result = await session.run(
                """
                MATCH (u:User)-[ :FOLLOWING]->( uk:User{id:$id})
                WHERE u.is_active = true
                RETURN count(*) as count
                """,
                id=str(id)

        )
        record=await result.single()

        return record
async def connection_with_book(id:UUID,book_id:UUID,status:BookStatus,session):
        result = await session.run(
                """
                MATCH (u:User{id:$id})
                MATCH (b:Book{id:$book_id})
                MERGE (u)-[r:CONNECTION]->(b)
                SET r.status = $status
                RETURN u.username as username,u.id as user_id, b.name as name,b.id as book_id
                """,
                id=str(id),
                book_id=str(book_id),
                status=status.value

        
        )
          
        record = await result.single()
        if not record:
                return None

        return {
                "user_id":record["user_id"],
                "username":record['username'],
                "book_name":record["name"],
                "book_id":record["book_id"]
        }
async def status_of_books(id:UUID,session):
       
        result = await session.run(
                 """
    MATCH (u:User {id: $id})-[r:CONNECTION]->(b:Book)
    RETURN r.status AS status,
           collect({name: b.name, id: b.id}) AS books,
           count(b) AS number
    """,
                id=str(id)
        )
        lista_status=[]
        async for record in result:
                lista_status.append({
                "status": record["status"],
                "books": record["books"],
                "number": record["number"]
    })

        return lista_status

async def how_much_he_read(user_id:UUID,session):
     
        result = await session.run(
                """
                MATCH(u:User{id:$user_id})-[r:CONNECTION{status:"done"}]->(b:Book)
                RETURN COUNT(b)

                """,
                user_id=str(user_id)
        )
        record=await result.single()

        return record

async def top_readers(session):
        result=await session.run(
                """
                MATCH (u:User)-[r:CONNECTION{status:"done"}]-(b:Book)
                WHERE u.is_active = true
                RETURN u.first_name as first_name,u.last_name as last_name,u.id as id,u.username as username,u.photo as photo,COUNT(b) as count
                ORDER BY count DESC
                LIMIT 3
                """
        )
        record=await result.data()

        top_list=[]
        for  r in record:
                photo_user=None
                if r['photo']==None:
                        photo_user=None
                else:
                
                        photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                top_list.append({
                        "first_name":r['first_name'],
                        "last_name":r['last_name'],
                        "id":r['id'],
                        "username":r['username'],
                        "photo":photo_user,
                        "count":r['count']
                })
        return top_list


async def validation_password(password):
        if len(password) < 8:
                return False
        lower=any(c.islower() for c in password)
        upper=any(c.isupper() for c in password)
        digit=any(c.isdigit() for c in password)
        special=any(c in "!@#$%^&*()_+[]}{:><|;'." for c in password)
        return lower and upper and digit and special

async def list_of_followers(user_id,session):
        result = await session.run(
                """
                        MATCH (u:User)-[:FOLLOWING]->(u2:User{id:$user_id})
                        WHERE u.is_active=true
                        RETURN u.first_name as first_name,u.last_name as last_name,u.id as id,u.username as username,u.photo as photo
                """,
                user_id=str(user_id)
        )
        list_of_followers=[]
        async for r in result:
                photo_user=None
                if r['photo']==None:
                        photo_user=None
                else:
                        photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                list_of_followers.append({
                       "id":r["id"],
                       "first_name":r["first_name"],
                       "last_name":r["last_name"],
                      "username":r["username"],
                      "photo":photo_user,
                    
              })
        return list_of_followers

async def list_following(user_id,session):
        result = await session.run(
                """
                        MATCH (u:User{id:$user_id})-[:FOLLOWING]->(u2:User)
                        WHERE u2.is_active = true
                        RETURN u2.first_name as first_name,u2.last_name as last_name,u2.id as id,u2.username as username,u2.photo as photo
                """,
                user_id=str(user_id)
        )
        list_of_following=[]
        async for r in result:
                photo_user=None
                if r['photo']==None:
                        photo_user=None
                else:
                        photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                list_of_following.append({
                      "id":r["id"],
                       "first_name":r["first_name"],
                       "last_name":r["last_name"],
                      "username":r["username"],
                      "photo":photo_user,
              })
        return list_of_following
async def userFollowing(user_id,session):
        result = await session.run(
                """  
                     MATCH (u:User {id: $user_id})
                     MATCH (u2:User)
                     OPTIONAL MATCH (u)-[f:FOLLOWING]->(u2)
                     WHERE u2.is_active = true
                     RETURN u.id AS current_user_id,u2.id as other_user_id,
                     CASE WHEN f IS NOT NULL THEN true ELSE false END AS isFollowing
                """,
                user_id=str(user_id)
        )
        list_of_following=[]
        async for r in result:
              list_of_following.append({
                      "current_user_id":r["current_user_id"],
                      "other_user_id":r["other_user_id"],
                      "isFollowing":r["isFollowing"]
                     
              })
        return list_of_following
async def userFollowingUser(user_id,user_id2,session):
        result = await session.run(
                """  
                     MATCH (u:User {id: $user_id})
                     MATCH (u2 :User{id:$user_id2})
                     OPTIONAL MATCH (u)-[f:FOLLOWING]->(u2)
                     RETURN u.id AS current_user_id,u2.id as other_user_id,
                     CASE WHEN f IS NOT NULL THEN true ELSE false END AS isFollowing
                """,
                user_id=str(user_id),
                user_id2=str(user_id2)
        )
        record=await result.single() 
        return { "current_user_id":record["current_user_id"],
                 "other_user_id":record["other_user_id"], 
                 "isFollowing":record["isFollowing"] }
async def like_comment(user_id:UUID,comment_id:UUID,session):
        
        valid = await session.run(
            """
            MATCH (u:User{id:$user_id})-[lc:LIKE_COMMENT]->(c:Comment{id:$comment_id})
            RETURN u.username as username
            """,
            user_id=str(user_id),
            comment_id=str(comment_id)


      )
        record = await valid.single()
        if record is not None:
            raise HTTPException(400,"u can't like same post two times")
        
        result = await session.run(
              """
              MATCH (u:User{id:$user_id})
              MATCH (c:Comment{id:$comment_id})
              MATCH (u2:User)-[:CREATE_COMMENT]->(c)
              MERGE (u)-[:LIKE_COMMENT]->(c)

              RETURN u.username as username,u.photo as photo,c.text_com as text_com,u2.id as receiver
              """,
              user_id=str(user_id),
              comment_id=str(comment_id)

        )
        
        record=await result.single()
        if not record:

                return None
        
        await create_notification(sender_id=user_id,user_id=record["receiver"],notification_type="like_comment",session=session,comment_id=comment_id)   
        return {
              "username":record["username"],
              "photo":record["photo"],
              "text_comment":record["text_com"]
        }
async def unlike_comment(user_id:UUID,comment_id:UUID,session):
        valid = await session.run(
            """
            MATCH (u:User{id:$user_id})-[lc:LIKE_COMMENT]->(c:Comment{id:$comment_id})
            RETURN u.username as username
            """,
            user_id=str(user_id),
            comment_id=str(comment_id)


      )
        record = await valid.single()
        if record is None:
            raise HTTPException(400,"u can't unlike post if post is not liked by you")
      
        result = await session.run(
            
            """
            MATCH (u:User{id:$user_id})-[lp:LIKE_COMMENT]->(c:Comment{id:$comment_id})
            DELETE lp
            RETURN u.username
            """,
            user_id=str(user_id),
            comment_id=str(comment_id)
      )
      
        record = await result.single()

        return {
                "deleted"
        }
async def status_of_book_byUser(book_id:UUID,user_id:UUID,session):
       
        result = await session.run(
                 """
    MATCH (u:User {id: $user_id})-[r:CONNECTION]->(b:Book{id:$book_id})
    RETURN r.status AS status,u.id as user_id,b.id as book_id
    """,
                user_id=str(user_id),
                book_id=str(book_id)
        )
       
        record=await result.single()
        if record is None:
                return None
        return {
                "status":record["status"],
                "user_id":record["user_id"],
                "book_id":record["book_id"]
        }
async def change_password(current_user,current_password,newPassword,newPassword2,session):
        
        result = await session.run(
                """
                MATCH(u:User{id:$current_user})
                RETURN u.password as password
                """,
                current_user=current_user
        )
        password=await result.single()

        
        if not verify_password(current_password, password["password"]):
                        raise HTTPException(401,"current password is not correct")
        if await validation_password(newPassword)==False:
                   raise HTTPException(400,"You need one upper and lower character and one digit and special characater")
        if await validation_password(newPassword2)==False:
                   raise HTTPException(400,"You need one upper and lower character and one digit and special characater")
        if newPassword!=newPassword2:
                raise HTTPException(401,"u need to put two times good")
        newPassword=hash_password(newPassword)
        result = await session.run(
                """
                MATCH(u:User{id:$current_user})
                SET u.password=$newPassword
                RETURN u.password as password
                """,
                current_user=current_user,
                newPassword=newPassword


        )

        rec=await result.single()

        return {
                "new_password":rec["password"]
        }
async def deactivation(current_user,password,session):
        

        result = await session.run(
                """
                MATCH(u:User{id:$current_user})
                RETURN u.username as username,u.password as password
                """,
                current_user=current_user
        )

        record=await result.single()

        if not verify_password(password,record["password"]):
             raise HTTPException(401,"password is not correct")
        
        result = await session.run(
                """
                MATCH(u:User{id:$current_user})
                SET u.is_active = false
                RETURN u.username as username
                """,
                current_user=current_user
        )
        

        return {
                "username":record["username"]
        }

async def is_user_active(id,session):
        result = await session.run(
                """
                MATCH(u:User{id:$id})
                RETURN u.id as id,u.is_active as is_active
                """,
                id = str(id)
        )
        record=await result.single()

        return {
                "id":record['id'],
                "is_active":record['is_active']
        }

async def activation(username,password,session):
        result  = await session.run(
            """MATCH(u:User {username:$username}) 
            RETURN u.id  as id,u.password as password,u.role as role""",
             username = username
        )
        record  = await result.single()
       
        if not record:
             return None
        if not verify_password(password,record["password"]):
             return None
        result  = await session.run(
            """MATCH(u:User {username:$username}) 
            SET u.is_active=true
            RETURN u.id  as id,u.password as password,u.role as role""",
             username = username
        )
        
        return {
                "id":record['id'],
                "role":record["role"]
        }
async def following_of_follower(current_user,session):
        result = await session.run(
                """
                MATCH
                (u:User{id:$current_user})-[f:FOLLOWING]->(u2:User)-[f2:FOLLOWING]->(u3:User)
                WHERE u<>u3 AND u3<>u2
                AND NOT EXISTS {
                       MATCH (u)-[:FOLLOWING]->(u3:User) 
                }
                RETURN u3.first_name as first_name,u3.last_name as last_name,u3.id as id,u3.username as username,u3.photo as photo,COUNT(DISTINCT f2) as count_mutuals
                ORDER BY count_mutuals DESC
                """,
                current_user=current_user
        )
        record=await result.data()
        list_mutuals=[]
        for r in record:
                photo_user=None
                if r['photo']==None:
                        photo_user=None
                else:
                                
                        photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                list_mutuals.append({
                        
                        'id':r['id'],
                        'first_name':r['first_name'],
                        'last_name':r['last_name'],
                        'username':r['username'],
                        'count_mutuals':r['count_mutuals'],
                        'photo':photo_user
                })
        return list_mutuals

async def searchUser(full_name:str,session):
        result = await session.run(

                """
                MATCH(u:User)
                WHERE toLower(u.first_name + " " + u.last_name) STARTS WITH $full_name or
                toLower(u.last_name) STARTS WITH $full_name or
                toLower(u.first_name) STARTS WITH $full_name or
                toLower(u.username)  STARTS WITH $full_name
                RETURN u.id as id,u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.birth_date as birth_date,u.photo as photo,u.bio as bio,u.role as role
                """,
                full_name=full_name
        )
        user_list = []
        record = await result.data()
        
        for r in record:
                photo_user=None
                if r['photo']==None:
                        photo_user=None
                else:

                        photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                user_list.append({
                        "id":r["id"],
                        "first_name": r["first_name"],
                        "last_name": r["last_name"],
                        "username": r["username"],
                        "gmail": r["gmail"],
                        "birth_date": r["birth_date"],
                        "photo": photo_user,
                        "role":r["role"],
                        "bio": r["bio"]})
        return user_list
async def checkPassowrd(current_user,password,session):
                result = await session.run(
                        """
                        MATCH(u:User{id:$current_user})
                        RETURN u.username as username,u.password as password
                        """,
                        current_user=current_user
                )
        
                record=await result.single()
        
                if not verify_password(password,record["password"]):
                     return False
                else:
                        return True

async def upload_profile_photo(user_id:UUID,file,session):
        upload(file,user_id)
        photo=f"users/{user_id}/{file.filename}"
        result = await session.run(
                """
                MATCH (u:User{id:$user_id})
                SET u.photo=$photo
                """,
                user_id=str(user_id),
                photo=photo
        )
        return {"photo":photo}

def upload(file,user_id):
    s3.upload_fileobj(file.file, "fotografije", f"users/{user_id}/{file.filename}")

async def count_of_users(session):
        result = await session.run(

                """
                MATCH (u:User)
                RETURN COUNT(distinct u.id) as number_of_users
                
                
                """


        )
        record = await result.single()

        return record['number_of_users']

async def count_of_deactivated_users(session):
        result = await session.run(

                """
                MATCH (u:User)
                WHERE u.is_active=false
                RETURN COUNT(distinct u) as number_of_deactivated_users
                
                
                """




        )
        record=await result.single()
        return record['number_of_deactivated_users']

async def getAllUsers(session):
        result= await session.run(
        """

         MATCH(u:User)
         OPTIONAL MATCH ()-[s:SUSPENSION]->(u)
         RETURN u.id as id,u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.is_active as is_active,u.role as role,u.birth_date as birth_date, CASE WHEN s IS NOT NULL THEN true ELSE false END as is_suspended    
        """
        )

        record=await result.data()
        list_users=[]
        for r in record:
                list_users.append(
                        {
                           "id":r['id'],
                           "first_name":r['first_name'],
                           "last_name":r['last_name'],
                           "username":r['username'],
                           "gmail":r['gmail'],
                           "is_active":r['is_active'],
                           "role":r['role'],
                           "birth_date":r['birth_date'],
                           "is_suspended":r['is_suspended']
                        }
                )
        return list_users

async def giveAdminRole(user_id:UUID,session):
        result=await session.run(

                """
                MATCH (u:User{id:$user_id})
                SET u.role = "admin"
                RETURN u.role as role,u.username as username
                """,
                user_id=str(user_id)

        )
        

        record=await result.single()

        return record['username']
async def suspensionAccount(user_id:UUID,adminId:UUID,reason:str,session):
        id = str(uuid.uuid4())
        suspended_at = datetime.now().astimezone().isoformat()
        result = await session.run(
                        """
                        OPTIONAL MATCH ()-[s:SUSPENSION]->(u:User{id:$user_id})
                        RETURN  s.reason as reason
                        """,
                        user_id=user_id
                )
        record = await result.single()
                
        if record is not None and record["reason"] is not None:
                raise HTTPException(status_code=403, detail="You are suspended")
                                

        result =await session.run(

                """
                MATCH (admin:User{id:$adminId,role:'admin'})
                MATCH (u:User{id:$user_id})
                MERGE (admin)-[s:SUSPENSION{id:$id,reason:$reason,suspended_at:$suspended_at}]->(u)
                RETURN  s.reason as reason,s.suspended_at as suspended_at, u.user_id as user_id,s.id as id
                
                """,
                user_id=str(user_id),
                adminId=str(adminId),
                id=id,
                reason=reason,
                suspended_at=suspended_at

        )

        record = await result.single()

        return {
                "id":record['id'],
                "user_id":record["user_id"],
                "reason":record["reason"],
                "suspended_at":record['suspended_at']
        }

async def getReason(username:str,session):
        result = await session.run(
                """
                MATCH ()-[s:SUSPENSION]->(u:User{username:$username})
                RETURN s.reason as reason, s.id as id
                """,
                username = username

        )
        record = await result.single()

        return {
                "reason":record['reason'],
                "id":record['id']
        }

async def deleteSuspensionAccount(user_id:UUID,adminId:UUID,session):
  
                

    result = await session.run(
    """
    MATCH (admin:User{id:$adminId,role:'admin'})
    MATCH (u:User{id:$user_id})
    MATCH (admin)-[s:SUSPENSION]->(u)
    DELETE s
    """,
    user_id=str(user_id),
    adminId=str(adminId)
)

    summary = await result.consume()

    print("Deleted relationships:", summary.counters.relationships_deleted)

 
      
async def getUsersByActivity(activity, session):
    result = await session.run(
        """
        MATCH (u:User)
        OPTIONAL MATCH ()-[s:SUSPENSION]->(u)
        WHERE u.is_active = $activity
        RETURN 
            u.id as id,
            u.first_name as first_name,
            u.last_name as last_name,
            u.username as username,
            u.gmail as gmail,
            u.is_active as is_active,
            u.role as role,
            u.birth_date as birth_date,
            CASE WHEN s IS NOT NULL THEN true ELSE false END as is_suspended
        """,
        activity=activity
    )

    record = await result.data()
    list_users = []

    for r in record:
        list_users.append({
            "id": r['id'],
            "first_name": r['first_name'],
            "last_name": r['last_name'],
            "username": r['username'],
            "gmail": r['gmail'],
            "is_active": r['is_active'],
            "role": r['role'],
            "birth_date": r['birth_date'],
            "is_suspended": r['is_suspended']
        })

    return list_users