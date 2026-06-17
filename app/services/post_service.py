from app.models.post import Post
from datetime import datetime
from uuid import UUID
import uuid
from fastapi import APIRouter,Depends,HTTPException
async def create_post(user_id:UUID,text_post:str,photo:str|None,session):
    
    post_id = str(uuid.uuid4())
    time_of_post= datetime.now().astimezone()
    result = await session.run (
        """
        MATCH(u:User{id:$user_id})
        CREATE(p:Post{id:$id,text_post:$text_post,photo:$photo,time_of_posting:$time_of_posting})
        MERGE (u)-[:CREATE_POST]->(p)
        RETURN u.username as username,u.photo as user_photo,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting

        
        """,
        user_id = str(user_id),
        id = post_id,
        text_post=text_post,
        photo = photo,
        time_of_posting=time_of_post


    )
    record = await result.single()
    return {
        "username":record["username"],
        "user_photo":record["user_photo"],
        "text_post":record["text_post"],
        "photo":record["photo"],
        "time_of_posting":record["time_of_posting"]
    }

async def get_posts_by_userId(user_id:UUID,session):
        result =await session.run(
            """
            MATCH (u:User{id:$user_id})-[:CREATE_POST]->(p:Post)
            RETURN u.username as username,u.user_photo as user_photo,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting
            """,
            user_id=str(user_id)

        )


        posts=[]
        async for r in result:
            posts.append({
                    "username":r["username"],
                    "user_photo":r["user_photo"],
                    "text_post":r["text_post"],
                    "photo":r["photo"],
                    "time_of_posting":r["time_of_posting"]
    
            })
        return posts

async def following_user_posts(user_id:UUID,session):
        result = await session.run(
          """
            MATCH (u:User{id:$user_id})-[:FOLLOWING]->(u2:User)
            WITH u,u2
            MATCH (u2)-[:CREATE_POST]->(p:Post)
            RETURN u2.username as username,u2.photo as user_photo,p.text_post as text_post,p.photo as photo,p.time_of_posting as time_of_posting
            ORDER by p.time_of_posting DESC
          """,
          user_id=str(user_id)
        )
        posts=[]
        async for r in result:
            posts.append({
                    "username":r["username"],
                    "user_photo":r["user_photo"],
                    "text_post":r["text_post"],
                    "photo":r["photo"],
                    "time_of_posting":r["time_of_posting"]
    
            })
        return posts

async def like_post(user_id:UUID,post_id:UUID,session):
        
        
        
        result = await session.run(
              """
              MATCH (u:User{id:$user_id})
              MATCH (p:Post{id:$post_id})
              MERGE (u)-[:LIKE_POST]->(p)
              RETURN u.username as username,u.photo as photo,p.text_post as text_post
              """,
              user_id=str(user_id),
              post_id=str(post_id)

        )
        
        record=await result.single()
        if not record:
                return None
        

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
      return f'{result} unlajkovao'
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
