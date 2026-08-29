from uuid import  UUID
import uuid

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
                RETURN c.id as id,c.text_com as text_com,c.time_of_posting as time_of_posting,u.id as user_id,u.username as username,u.photo as user_photo
                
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
                      "user_photo":photo_user
                }