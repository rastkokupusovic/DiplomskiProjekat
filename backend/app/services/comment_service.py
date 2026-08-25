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
       