from app.models.post import Post
from datetime import datetime
from uuid import UUID
import uuid
from fastapi import APIRouter,Depends,HTTPException
from app.db.db import s3
from app.services.notification_service import create_notification
async def create_post(user_id:UUID,text_post:str,file,session):
    
    post_id = str(uuid.uuid4())
    time_of_post= datetime.now().astimezone()
    photo = None
    if  file !=None:
      upload(file,post_id)
      photo=f"posts/{post_id}/{file.filename}"
    if len(text_post)>250 or len(text_post)<1:
          raise HTTPException(400,'Post need to have lower then 250 characters')
       
    result = await session.run (
        """
        MATCH(u:User{id:$user_id})
        CREATE(p:Post{id:$id,text_post:$text_post,photo:$photo,time_of_posting:$time_of_posting,edited_at:null})
        MERGE (u)-[:CREATE_POST]->(p)
        RETURN u.username as username,u.photo as user_photo,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting,p.edited_at as edited_at

        
        """,
        user_id = str(user_id),
        id = post_id,
        text_post=text_post,
        photo = photo,
        time_of_posting=time_of_post.isoformat()


    )

    record = await result.single()
    return {
        "username":record["username"],
        "user_photo":record["user_photo"],
        "text_post":record["text_post"],
        "photo":record["photo"],
        "time_of_posting":record["time_of_posting"],
        "edited_at":record['edited_at']
    }

async def edit_post(user_id:UUID,text_post:str,file,post_id:UUID,session):
      edited_at=datetime.now().astimezone().isoformat()
      photo=None
      if file:
            upload(file,post_id)
            photo=f"posts/{post_id}/{file.filename}"
      result = await session.run(
            
            """
            MATCH(u:User{id:$user_id})-[:CREATE_POST]->(p:Post{id:$post_id})
            SET p.text_post=$text_post,
                p.edited_at=$edited_at
            SET p.photo = CASE 
                  WHEN $photo IS NOT NULL THEN $photo 
                  ELSE p.photo 
            END
            RETURN u.id as user_id,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting,p.edited_at as edited_at

            """,
            user_id = str(user_id),
            post_id=str(post_id),
            text_post = text_post,
            photo = photo,
            edited_at=edited_at

      )
      record = await result.single()
      return {
              
              "text_post":record["text_post"],
              "photo":record["photo"],
              "time_of_posting":record["time_of_posting"],
              "edited_at":record['edited_at']
          }
async def get_posts_by_userId(current_user:UUID,user_id:UUID,session):
      
        result =await session.run(
           """
            
            MATCH (u:User {id: $user_id})-[:CREATE_POST]->(p:Post)
            WHERE NOT EXISTS{
                                    MATCH (:User)-[:DELETED]->(p)
                                    }
            OPTIONAL MATCH (u2:User)-[lp:LIKE_POST]->(p)
            OPTIONAL MATCH (u3:User {id: $current_user})-[my_like:LIKE_POST]->(p)

            OPTIONAL MATCH (p)<-[:COMMENT_TO]-(c:Comment)
            OPTIONAL MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)

            WITH
            u,
            p,
            COUNT(DISTINCT lp) AS number_of_likes,
            COUNT(DISTINCT c) + COUNT(DISTINCT c2) AS total_comments,
            my_like IS NOT NULL AS isLiked

            WHERE u.is_active = true

            RETURN
            u.id AS user_id,
            u.username AS username,
            u.photo AS user_photo,
            p.id AS id,
            p.text_post AS text_post,
            p.photo AS photo,
            p.time_of_posting AS time_of_posting,
            number_of_likes,
            total_comments,
            isLiked

            ORDER BY p.time_of_posting DESC
            """,
            user_id=str(user_id),
            current_user=str(current_user)

        )


        posts=[]
        async for r in result:
            photo_user=None
            if r['user_photo']==None:
                              photo_user=None
            else:
                  photo_user=f"http://localhost:9000/fotografije/{r['user_photo']}"
            if r['photo']!=None:
                              photo=f"http://localhost:9000/fotografije/{r['photo']}"
            else:
                  photo=r['photo']
            posts.append({
                    "user_id":r["user_id"],
                    "username":r["username"],
                    "user_photo":photo_user,
                    "id":r["id"],
                    "text_post":r["text_post"],
                    "photo":photo,
                    "time_of_posting":r["time_of_posting"],
                    "number_of_likes":r["number_of_likes"],
                    "number_of_comments":r['total_comments'],
                    "isLiked":r['isLiked']
    
            })
        return posts

async def following_user_posts(user_id:UUID,session):
        result = await session.run(
          """
            MATCH (u:User{id:$user_id})
            MATCH (u2:User)-[:CREATE_POST]->(p:Post)
            WHERE ( u2 = u OR (u)-[:FOLLOWING]->(u2))
            AND NOT EXISTS {
              MATCH (:User)-[:DELETED]->(p)
          }

            OPTIONAL MATCH (u3:User)-[lp:LIKE_POST]->(p)
            OPTIONAL MATCH (u)-[l:LIKE_POST]->(p)
            OPTIONAL MATCH (p)<-[:COMMENT_TO]-(c:Comment)
            OPTIONAL MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)

            WITH 
            u2,
            p,
            COUNT(DISTINCT lp) as number_of_likes,
            (COUNT(DISTINCT c) + COUNT(DISTINCT c2)) as total_comments,
            l IS NOT NULL AS isLiked,
            p.edited_at IS NOT NULL as isEdited,
            u2 = u AS myPost

            WHERE u2.is_active = true
            RETURN  u2.id as user_id,u2.username as username,u2.photo as user_photo,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting,p.edited_at as edited_at,
            p.id as id,
            number_of_likes,
            total_comments,
            isLiked,
            myPost,
            isEdited

            ORDER BY p.time_of_posting DESC
            """,
          user_id=str(user_id)
        )
        posts=[]
        
        async for r in result:
            photo_user=None
            if r['user_photo']==None:
                  photo_user=None
            else:
                  photo_user=f"http://localhost:9000/fotografije/{r['user_photo']}"
            if r['photo']!=None:
                  photo=f"http://localhost:9000/fotografije/{r['photo']}"
            else:
                  photo=r['photo']
            posts.append({
                    "id":r["id"],
                    "username":r["username"],
                    "user_photo":photo_user,
                    "text_post":r["text_post"],
                    "photo":photo,
                    "time_of_posting":r["time_of_posting"],
                    "number_of_likes":r["number_of_likes"],
                    "number_of_comments":r['total_comments'],
                    "user_id":r["user_id"],
                    "isLiked":r['isLiked'],
                    "myPost":r['myPost'],
                    "edited_at":r['edited_at'],
                    "isEdited":r['isEdited']
    
            })
        return posts
async def post_liked_by_user(user_id:UUID,post_id,session):
      result=await session.run(
            """
        MATCH (u:User{id:$user_id})-[lp:LIKE_POST]->(p:Post{id:$post_id})
        RETURN u.id as user_id,p.id as post_id
      """,
            user_id=str(user_id),
            post_id=str(post_id)
      )
      
      record = await result.single()
      if record is not None:
            return True
      else:
            return False
      
     
      
async def like_post(user_id:UUID,post_id:UUID,session):
        
        valid = await session.run(
            """
            MATCH (u:User{id:$user_id})-[lp:LIKE_POST]->(p:Post{id:$post_id})
            RETURN u.username as username
            """,
            user_id=str(user_id),
            post_id=str(post_id)


      )
        record = await valid.single()
        if record is not None:
            raise HTTPException(400,"u can't like same post two times")
        
        result = await session.run(
              """
              MATCH (u:User{id:$user_id})
              MATCH (p:Post{id:$post_id})
                  WHERE NOT EXISTS{
                                        MATCH (:User)-[:DELETED]->(p)
                                    }
              MATCH (u2:User)-[:CREATE_POST]->(p)
              MERGE (u)-[:LIKE_POST]->(p)
              RETURN u.username as username,u.photo as photo,p.text_post as text_post,u2.id as receiver
              """,
              user_id=str(user_id),
              post_id=str(post_id)

        )
       
        record=await result.single()

        if not record:
                return None
        if user_id !=record["receiver"]:
                    await create_notification(sender_id=user_id,user_id=record["receiver"],notification_type="liked_post",session=session,post_id=post_id)   

        return {
              "username":record["username"],
              "photo":record["photo"],
              "text_post":record["text_post"]
        }
async def unlike_post(user_id:UUID,post_id:UUID,session):
      valid = await session.run(
            """
            MATCH (u:User{id:$user_id})-[lp:LIKE_POST]->(p:Post{id:$post_id})
            RETURN u.username as username
            """,
            user_id=str(user_id),
            post_id=str(post_id)


      )
      record = await valid.single()
      if record is None:
            raise HTTPException(400,"u can't unlike post if post is not liked by you")
      
      result = await session.run(
            
            """
            MATCH (u:User{id:$user_id})-[lp:LIKE_POST]->(p:Post{id:$post_id})
            DELETE lp
            RETURN u.username
            """,
            user_id=str(user_id),
            post_id=str(post_id)
      )
      return {'deleted'}
async def count_likes(post_id:UUID,session):
        result = await session.run(
                """
                MATCH(u:User)-[lp:LIKE_POST]->(p:Post{id:$post_id})
                RETURN COUNT(lp) as count
                """,
                post_id=str(post_id)
        )
        record = await result.single()
        return record
async def create_comment(user_id:UUID,post_id:UUID,text_com:str,photo:str | None,session):
      comment_id=uuid.uuid4()
      time_of_post= datetime.now().astimezone()
      if len(text_com)<=1:
            raise HTTPException(400,"need more then one letter")
      result = await session.run(
            """
            MATCH(u:User{id:$user_id})
            MATCH(p:Post{id:$post_id})
            WHERE NOT EXISTS{
                   MATCH (:User)-[:DELETED]->(p)
                  }
            CREATE(c:Comment{id:$comment_id,text_com:$text_com,time_of_posting:$time_of_posting,photo:$photo})
         
            MERGE (u)-[:CREATE_COMMENT]->(c)-[:COMMENT_TO]->(p)
            WITH u,p,c
            MATCH (u2:User)-[:CREATE_POST]->(p)
            RETURN p.text_post as text_post,u.username as username,u.photo as user_photo,c.text_com as text_com,c.time_of_posting as time_of_posting,c.photo as photo,u2.id as receiver
            """,
            user_id=str(user_id),
            post_id=str(post_id),
            comment_id=str(comment_id),
            text_com=text_com,
            time_of_posting=time_of_post.isoformat(),
            photo=photo
      )
      record =await result.single()
      if user_id !=record["receiver"]:
            await create_notification(sender_id=user_id,user_id=record["receiver"],notification_type="comment_to_post",session=session,post_id=post_id)   
      return {
            "text_post":record["text_post"],
            "username":record["username"],
            "user_photo":record["user_photo"],
            "text_com":record["text_com"],
            "time_of_posting":record["time_of_posting"],
            "comment_photo":record["photo"]
}
async def create_comment_to_comment(user_id:UUID,text_com:str,photo:str | None,comment_id:UUID,session):
      comment_id2=uuid.uuid4()
      time_of_post= datetime.now().astimezone()
      result = await session.run(
            """
            MATCH(u:User{id:$user_id})
            MATCH(c1:Comment{id:$comment_id1})
            MATCH(u3:User)-[:CREATE_COMMENT]->(c1)
            WITH u,c1,u3
            CREATE(c2:Comment{id:$comment_id2,text_com:$text_com,time_of_posting:$time_of_posting,photo:$photo})
            MERGE (u)-[:CREATE_COMMENT]->(c2)-[:TO_COMMENT]->(c1)
            WITH u,c1,c2,u3
          
            RETURN u.username as username,u.photo as user_photo,c2.text_com as text_com,c2.time_of_posting as time_of_posting,c2.photo as photo,u3.id as receiver

            """,
            user_id=str(user_id),
            comment_id1=str(comment_id),
            comment_id2=str(comment_id2),
            text_com=text_com,
            time_of_posting= time_of_post,
            photo = photo
      )
      record =await result.single()
      print(record)
      await create_notification(sender_id=user_id,user_id=record["receiver"],notification_type="comment_to_comment",session=session,comment_id=comment_id)   
      return {
      
            "text_post":record["text_com"],
            "username":record["username"],
            "user_photo":record["user_photo"],
            "text_com":record["text_com"],
            "time_of_posting":record["time_of_posting"],
            "comment_photo":record["photo"]
      }

async def read_comments_for_post(post_id:UUID,user_id:UUID,session):
            result = await session.run(
            """
                MATCH (u:User)-[:CREATE_COMMENT]->(c:Comment)-[:COMMENT_TO]->(p:Post{id:$post_id})
                OPTIONAL MATCH (u2:User)-[:CREATE_COMMENT]->(c2:Comment)-[:TO_COMMENT *..5]->(c)
                OPTIONAL MATCH (:User)-[lc:LIKE_COMMENT]->(c)
                OPTIONAL MATCH ()-[d2:DELETED]-(c)
                MATCH (current_user:User{id:$user_id})

                OPTIONAL MATCH (current_user)-[lk:LIKE_COMMENT]->(c)
                
                OPTIONAL MATCH(:User)-[lc2:LIKE_COMMENT]->(c2)
                OPTIONAL MATCH (current_user)-[lk2:LIKE_COMMENT]->(c2)

                WITH c, u, c2, u2,COUNT(DISTINCT lc) as number_of_likes,lk is NOT NULL AS isLiked,d2 is NOT NULL as isDeleted,COUNT(DISTINCT lc2) as comment_number_of_likes, EXISTS((current_user)-[:LIKE_COMMENT]->(c2)) AS comment_isLiked,EXISTS(()-[:DELETED]->(c2)) as commentIsDeleted
                ORDER BY c2.time_of_posting ASC
                WITH c, u, collect(CASE WHEN c2 is NOT NULL THEN {comment_id:c2.id,text_com:c2.text_com,time_of_posting:c2.time_of_posting,username:u2.username,user_id:u2.id,photo:u2.photo,number_of_likes:comment_number_of_likes,isLiked:comment_isLiked,is_active:u2.is_active,isDeleted:commentIsDeleted} END)  as list_of_comments,number_of_likes,isLiked,isDeleted
               
                WITH c, u, list_of_comments,number_of_likes,isLiked,isDeleted
                ORDER BY c.time_of_posting DESC
                RETURN  c.id AS main_comment_id,c.text_com AS main_text_com,c.time_of_posting AS main_comment_time_of_posting,u.username AS username,u.id as user_id ,u.photo AS photo,list_of_comments,number_of_likes,isLiked,u.is_active as is_active,isDeleted
            """,
            post_id=str(post_id),
            user_id=str(user_id)
      )
            record= await result.data()

            lista = []

            for r in record:
                  photo_user=None
                  if r['photo']==None:
                              photo_user=None
                  else:
                              photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
            
                  
                  lista.append({
            "main_comment_id":r["main_comment_id"],
            "text": r["main_text_com"],
            "time": r["main_comment_time_of_posting"],
            "username": r["username"],
            "user_photo":photo_user,
            "user_id":r["user_id"],
            "number_of_likes":r["number_of_likes"],
            "isLiked":r['isLiked'],
            "is_active":r['is_active'],
            "isDeleted":r['isDeleted'],
        "comments": [
            {
                "comment_id":c["comment_id"],
                "text": c["text_com"],
                "time": c["time_of_posting"],
                "username": c["username"],
                  "photo": (
                    None
                    if c["photo"] is None
                    else f"http://localhost:9000/fotografije/{c['photo']}"
                ),
                "user_id":c['user_id'],
                 "number_of_likes":c["number_of_likes"],
                 "isLiked":c["isLiked"],
                 "is_active":c['is_active'],
                 'isDeleted':c['isDeleted'],
            }
            for c in r["list_of_comments"]
            
        ]
    })

            return lista


async def delete_post(post_id:UUID,user_id:UUID,session):
      result= await session.run(

            """
            MATCH(u:User{id:$user_id})-[:CREATE_POST]->(p:Post{id:$post_id})
            WITH u,p
            OPTIONAL MATCH(c:Comment)-[:COMMENT_TO]->(p)
            WITH u,p,c
            OPTIONAL MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)
            DETACH DELETE p,c,c2

            """,
            post_id=str(post_id),
            user_id=str(user_id)
      )

      return result
async def delete_comment(comment_id:UUID,user_id:UUID,session):
      result = await session.run(

            """
            MATCH(u:User{id:$user_id})-[:CREATE_COMMENT]->(c:Comment{id:comment_id})
            WITH u,c
            MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)
            DETACH DELETE c,c2
            """,
            comment_id=comment_id,
            user_id=user_id

      )
      return result


async def delete_post_by_admin(post_id:UUID,session):
      result= await session.run(

            """
            MATCH(u:User)-[:CREATE_POST]->(p:Post{id:$post_id})
            WITH u,p
            MATCH(c:Comment)-[:COMMENT_TO]->(p)
            WITH u,p,c
            MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)
            DETACH DELETE p,c,c2

            """,
            post_id=str(post_id),
    
      )

      return result

async def delete_post_by_admin(post_id:UUID,session):
      result= await session.run(

            """
            MATCH(u:User)-[:CREATE_POST]->(p:Post{id:$post_id})
            WITH u,p
            MATCH(c:Comment)-[:COMMENT_TO]->(p)
            WITH u,p,c
            MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)
            DETACH DELETE p,c,c2

            """,
            post_id=str(post_id),
    
      )

      return result

async def delete_comment_by_admin(comment_id:UUID,session):
      result = await session.run(

            """
            MATCH(u:User)-[:CREATE_COMMENT]->(c:Comment{id:comment_id})
            WITH u,c
            MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)
            DETACH DELETE c,c2
            """,
            comment_id=comment_id,


      )
      return result

async def count_comments_by_post(post_id,session):
      result = await session.run(
            """
            
            MATCH(c:Comment)-[cp:COMMENT_TO]->(p:Post{id:$post_id})
            OPTIONAL MATCH (c2:Comment)-[cc:TO_COMMENT*..5]->(c)
            RETURN p.id as id,(COUNT(DISTINCT c)+COUNT(DISTINCT c2)) as total_comments
      
            """,

            post_id=str(post_id)
            
      )
      record = await result.data()
      lista=[]
      for r in record:
            lista.append({
                  "postId":r['id'],
                  "count":r['total_comments']
            })

      return lista

async def get_post_byId(post_id,session):
      result = await session.run(
            """
            MATCH(p:Post{id:$post_id})
            MATCH (u:User)-[:CREATE_POST]->(p)
            OPTIONAL MATCH(admin:User)-[d:DELETED]->(p)
            WITH p,d,u,
            d is not NULL as isDeleted
            RETURN u.id as user_id,u.username as username,u.photo as user_photo,p.id as id,p.text_post as text_post,p.photo as photo,isDeleted


            """,
            post_id=str(post_id)
      )
      record=await result.single()
      user_photo=None
      photo=None
      if record["photo"] is not None:
              photo = f"http://localhost:9000/fotografije/{record['photo']}"
      
      if record['user_photo'] is not None:
              user_photo=f"http://localhost:9000/fotografije/{record['user_photo']}"
      return {
             "user_id":record['user_id'],
              "id":record['id'],
              "username":record['username'],
              "user_photo":user_photo,       
              "text_post":record["text_post"],
              "photo":photo,
              "isDeleted":record['isDeleted']
      
            
          }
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

def upload(file,post_id):
    s3.upload_fileobj(file.file, "fotografije", f"posts/{post_id}/{file.filename}")

async def get_list_of_likes(post_id:UUID,session):
      result = await session.run(
              """
                  MATCH(u:User)-[lk:LIKE_POST]->(p:Post{id:$post_id})
                  WHERE u.is_active = true
                  RETURN u.first_name as first_name,u.last_name as last_name,u.id as id,u.username as username,u.photo as photo
              """,
              post_id=str(post_id)

            
      )
      list_of_likes=[]
      async for r in result:
                      photo_user=None
                      if r['photo']==None:
                              photo_user=None
                      else:
                              photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                      list_of_likes.append({
                            "id":r["id"],
                             "first_name":r["first_name"],
                             "last_name":r["last_name"],
                            "username":r["username"],
                            "photo":photo_user
                    })
      return list_of_likes
      
async def get_post_byId_for_notifications(post_id, current_user: UUID, session):
    result = await session.run(
        """
        MATCH (u:User)-[:CREATE_POST]->(p:Post {id: $post_id})
        OPTIONAL MATCH (admin:User)-[d:DELETED]->(p)
        OPTIONAL MATCH (u2:User)-[lp:LIKE_POST]->(p)
        OPTIONAL MATCH (u3:User {id: $current_user})-[my_like:LIKE_POST]->(p)

        OPTIONAL MATCH (p)<-[:COMMENT_TO]-(c:Comment)
        OPTIONAL MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)

        WITH
            u,
            p,
            COUNT(DISTINCT lp) AS number_of_likes,
            COUNT(DISTINCT c) + COUNT(DISTINCT c2) AS total_comments,
            my_like IS NOT NULL AS isLiked

        WHERE u.is_active = true

        RETURN
            u.id AS user_id,
            u.username AS username,
            u.photo AS user_photo,
            p.id AS id,
            p.text_post AS text_post,
            p.photo AS photo,
            p.time_of_posting AS time_of_posting,
            number_of_likes,
            total_comments,
            isLiked
        """,
        post_id=str(post_id),
        current_user=str(current_user)
    )

    record = await result.single()

    if record is None:
        return None
    if record["user_photo"] is not None:
        photo_user = f"http://localhost:9000/fotografije/{record['user_photo']}"
    else:
        photo_user = None
    if record["photo"] is not None:
        photo = f"http://localhost:9000/fotografije/{record['photo']}"
    else:
        photo = None

    return {
        "user_id": record["user_id"],
        "username": record["username"],
        "user_photo": photo_user,
        "id": record["id"],
        "text_post": record["text_post"],
        "photo": photo,
        "time_of_posting": record["time_of_posting"],
        "number_of_likes": record["number_of_likes"],
        "number_of_comments": record["total_comments"],
        "isLiked": record["isLiked"]
    }
async def getCountOfPosts(session):
      result = await session.run(
            """
            MATCH (p:Post)
            RETURN count(distinct p.id) as number_of_posts
            """

             
      )
      record=await result.single()

      return record['number_of_posts']

async def allPosts(user_id,session):
        result = await session.run(
          """
            MATCH (u:User{id:$user_id})
            MATCH (u2:User)-[:CREATE_POST]->(p:Post)
            WHERE NOT EXISTS{
              MATCH (:User)-[:DELETED]->(p)
          }

            OPTIONAL MATCH (u3:User)-[lp:LIKE_POST]->(p)
            OPTIONAL MATCH (u)-[l:LIKE_POST]->(p)
            OPTIONAL MATCH (p)<-[:COMMENT_TO]-(c:Comment)
            OPTIONAL MATCH (c2:Comment)-[:TO_COMMENT*..5]->(c)

            WITH 
            u2,
            p,
            COUNT(DISTINCT lp) as number_of_likes,
            (COUNT(DISTINCT c) + COUNT(DISTINCT c2)) as total_comments,
            l IS NOT NULL AS isLiked,
            p.edited_at IS NOT NULL as isEdited,
            u2 = u AS myPost

            WHERE u2.is_active = true
            RETURN  u2.id as user_id,u2.username as username,u2.photo as user_photo,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting,p.edited_at as edited_at,
            p.id as id,
            number_of_likes,
            total_comments,
            isLiked,
            myPost,
            isEdited

            ORDER BY p.time_of_posting DESC
            """,
            user_id=user_id
        )
        posts=[]
        
        async for r in result:
            photo_user=None
            if r['user_photo']==None:
                  photo_user=None
            else:
                  photo_user=f"http://localhost:9000/fotografije/{r['user_photo']}"
            if r['photo']!=None:
                  photo=f"http://localhost:9000/fotografije/{r['photo']}"
            else:
                  photo=r['photo']
            posts.append({
                    "id":r["id"],
                    "username":r["username"],
                    "user_photo":photo_user,
                    "text_post":r["text_post"],
                    "photo":photo,
                    "time_of_posting":r["time_of_posting"],
                    "number_of_likes":r["number_of_likes"],
                    "number_of_comments":r['total_comments'],
                    "user_id":r["user_id"],
                    "isLiked":r['isLiked'],
                    "myPost":r['myPost'],
                    "edited_at":r['edited_at'],
                    "isEdited":r['isEdited']
    
            })
        return posts
async def deletePostByAdmin(adminId, postId, reason, session):
    id = str(uuid.uuid4())
    deleted_at = datetime.now().astimezone()

    valid = await session.run(
        """
        MATCH(admin:User{id:$adminId})-[d:DELETED]->(post:Post{id:$postId})
        RETURN d
        """,
        adminId=adminId,
        postId=postId
    )

    record1 = await valid.single()

    if record1 is not None:
        raise HTTPException(400, "Ova objava je vec brisana")

    result = await session.run(
        """
        MATCH(admin:User{id:$adminId})
        MATCH(post:Post{id:$postId})
        MATCH(u)-[:CREATE_POST]->(post)
        MERGE(admin)-[d:DELETED{id:$id,reason:$reason,deleted_at:$deleted_at}]->(post)
        RETURN admin.id as adminId,
               d.deleted_at as deleted_at,
               post.id as postId,
               u.id as id
        """,
        id=id,
        deleted_at=deleted_at,
        reason=reason,
        adminId=adminId,
        postId=postId
    )

    record = await result.single()
    await create_notification(sender_id=adminId,user_id=record["id"],notification_type="post_deleted",session=session,post_id=postId)   
    return {
        "deletedPost": record["postId"],
        "deleted_at": record["deleted_at"],
        "deleted_by": record["adminId"]
    }

async def getCountOfDeletedPosts(session):
      result = await session.run(
            """
            MATCH ()-[:DELETED]-(p:Post)
            RETURN count(distinct p.id) as number_of_posts
            """

             
      )
      record=await result.single()

      return record['number_of_deleted_posts']