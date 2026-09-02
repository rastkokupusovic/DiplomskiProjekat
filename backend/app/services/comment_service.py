from uuid import  UUID
import uuid
from fastapi import APIRouter,Depends,HTTPException
from datetime import datetime
from app.services.notification_service import create_notification
async def count_likes(comment_id:UUID,session):
        result = await session.run(
                """
                MATCH(u:User)-[lp:LIKE_COMMENT]->(c:Comment{id:$comment_id})
                RETURN COUNT(lp) as count
                """,
                comment_id=str(comment_id)
        )
        record = await result.single()
        return record


async def getCountOfComments(session):
      result = await session.run(
            """
            MATCH (c:Comment)
            RETURN count(distinct c.id) as number_of_comments
            """

             
      )
      record=await result.single()

      return record['number_of_comments']

async def getCommentById(comment_id,session):
       result = await session.run(
                """
                MATCH (u:User)-[:CREATE_COMMENT]->(c:Comment{id:$comment_id})
                OPTIONAL MATCH ()-[d:DELETED]->(c)
                WITH u,c,d is NOT NULL as isDeleted
                RETURN c.id as id,c.text_com as text_com,c.time_of_posting as time_of_posting,u.id as user_id,u.username as username,u.photo as user_photo,isDeleted
                
                """,
                comment_id=comment_id
              
       )
       record=await result.single()

       if record is not None:
                if record['user_photo']==None:
                  photo_user=None
                else:
                  photo_user=f"http://localhost:9000/fotografije/{record['user_photo']}"

                return {
                      "comment_id":record['id'],
                      "text":record['text_com'],
                      'time':record['time_of_posting'],
                      'user_id':record['user_id'],
                      'username':record['username'],
                      "user_photo":photo_user,
                      'isDeleted':record['isDeleted']
                }
async def deleteCommentByAdmin(adminId, commentId, reason, session):
    id = str(uuid.uuid4())
    deleted_at = datetime.now().astimezone()

    valid = await session.run(
        """
        MATCH(admin:User{id:$adminId})-[d:DELETED]->(c:Comment{id:$commentId})
        RETURN d
        """,
        adminId=adminId,
        commentId=commentId
    )

    record1 = await valid.single()

    if record1 is not None:
        raise HTTPException(400, "Ova objava je vec brisana")

    result = await session.run(
        """
        MATCH(admin:User{id:$adminId})
        MATCH(c:Comment{id:$commentId})
        MATCH(u:User)-[:CREATE_COMMENT]->(c)
        MERGE(admin)-[d:DELETED{id:$id,reason:$reason,deleted_at:$deleted_at}]->(c)
        RETURN admin.id as adminId,
               d.deleted_at as deleted_at,
               c.id as commentId,
               u.id as id
        """,
        id=id,
        deleted_at=deleted_at,
        reason=reason,
        adminId=adminId,
        commentId=commentId
    )

    record = await result.single()
    await create_notification(sender_id=adminId,user_id=record["id"],notification_type="comment_deleted",session=session,comment_id=commentId)   
    return {
        "deletedPost": record["commentId"],
        "deleted_at": record["deleted_at"],
        "deleted_by": record["adminId"]
    }
async def getCountOfDeletedComments(session):
      result = await session.run(
            """
            MATCH ()-[:DELETED]->(c:Comment)
            RETURN count(distinct c.id) as number_of_deleted_comments
            """

             
      )
      record=await result.single()

      return record['number_of_deleted_comments']