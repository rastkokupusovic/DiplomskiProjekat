from datetime import datetime
import uuid




async def create_notification(sender_id,user_id,notification_type,session,post_id=None,comment_id=None,report_id=None,review_id=None):

        notification_id = str(uuid.uuid4())
        created_at = datetime.now().astimezone().isoformat()
        result = await session.run(
        """
        MATCH (sender:User {id:$sender_id})
        MATCH (user:User {id:$user_id})
        CREATE (n:Notification {id:$notification_id,type:$notification_type,is_read:false,created_at:$created_at})
        CREATE(sender)-[:CREATE_NOTIFICATION]->(n)
        CREATE(n)-[:NOTIFICATION_FOR]->(user)

        RETURN n.id AS id
        """,
        sender_id=str(sender_id),
        user_id=str(user_id),
        notification_id=notification_id,
        notification_type=notification_type,
        created_at=created_at
    )

        record = await result.single()

        if not record:
         return None

        notification_id = record["id"]

        if post_id is not None:
         await session.run(
            """
            MATCH (n:Notification {id:$notification_id})
            MATCH (p:Post {id:$post_id})
            CREATE (n)-[:ABOUT]->(p)
            """,
            notification_id=notification_id,
            post_id=str(post_id)
        )

        if comment_id is not None:
         await session.run(
            """
            MATCH (n:Notification {id:$notification_id})
            MATCH (c:Comment {id:$comment_id})
            CREATE (n)-[:ABOUT]->(c)
            """,
            notification_id=notification_id,
            comment_id=str(comment_id)
        )
        if report_id is not None:
          await session.run(
            """
                MATCH (n:Notification {id:$notification_id})
                MATCH (r:Report {id:$report_id})
                CREATE (n)-[:ABOUT]->(r)
            """,
            notification_id=notification_id,
            report_id=report_id
        )
          if review_id is not None:
                  await session.run(
                    """
                        MATCH (n:Notification {id:$notification_id})
                        MATCH (r:Review {id:$review_id})
                        CREATE (n)-[:ABOUT]->(r)
                    """,
                    notification_id=notification_id,
                    review_id=review_id
                )  
        return notification_id


async def get_notifications(current_user,session):
        result = await session.run(
                """
                MATCH (n:Notification)-[:NOTIFICATION_FOR]->(u:User{id:$current_user})
                MATCH (sender:User)-[:CREATE_NOTIFICATION]->(n)
                OPTIONAL MATCH (n)-[:ABOUT]->(p:Post)
                OPTIONAL MATCH (n)-[:ABOUT]->(c:Comment)
                WITH n, sender, p, c,
                COUNT {
                MATCH(unread:Notification)-[:NOTIFICATION_FOR]->(u)
                WHERE unread.is_read = false
                RETURN unread
                } as count_not_readed_notifications
                RETURN n.id as id,n.type as type,n.is_read as is_read,n.created_at as created_at,sender.id as sender_id,sender.username as sender_username,sender.first_name as sender_first_name,sender.last_name as sender_last_name,sender.photo as sender_photo,p.id as post_id,c.id as comment_id,count_not_readed_notifications
                ORDER BY n.created_at DESC
                """,
                current_user=str(current_user)
        )

        notifications=[]
        async for r in result:
                photo_user=None
                if r['sender_photo']==None:
                        photo_user=None
                else:
                        photo_user=f"http://localhost:9000/fotografije/{r['sender_photo']}"

                notifications.append({
                        "id":r["id"],
                        "type":r["type"],
                        "is_read":r["is_read"],
                        "created_at":r["created_at"],
                        "sender_id":r["sender_id"],
                        "sender_username":r["sender_username"],
                        "sender_first_name":r["sender_first_name"],
                        "sender_last_name":r["sender_last_name"],
                        "sender_photo":photo_user,
                        "post_id":r["post_id"],
                        "comment_id":r["comment_id"],
                        "not_readed":r['count_not_readed_notifications']
                })
        await readNotifications(current_user=current_user,session=session)
        return notifications

async def readNotifications(current_user,session):
      result = await session.run(

            """
            MATCH (n:Notification)-[:NOTIFICATION_FOR]->(u:User{id:$current_user})
            SET n.is_read=true
            


            """,
            current_user=current_user
      )

async def get_notifications_navbar(current_user,session):
        result = await session.run(
                """
                MATCH (n:Notification)-[:NOTIFICATION_FOR]->(u:User{id:$current_user})
                MATCH (sender:User)-[:CREATE_NOTIFICATION]->(n)
                OPTIONAL MATCH (n)-[:ABOUT]->(p:Post)
                OPTIONAL MATCH (n)-[:ABOUT]->(c:Comment)
                WITH n, sender, p, c,
                COUNT {
                MATCH(unread:Notification)-[:NOTIFICATION_FOR]->(u)
                WHERE unread.is_read = false
                RETURN unread
                } as count_not_readed_notifications
                RETURN n.id as id,n.type as type,n.is_read as is_read,n.created_at as created_at,sender.id as sender_id,sender.username as sender_username,sender.first_name as sender_first_name,sender.last_name as sender_last_name,sender.photo as sender_photo,p.id as post_id,c.id as comment_id,count_not_readed_notifications
                ORDER BY n.created_at DESC
                """,
                current_user=str(current_user)
        )

        notifications=[]
        async for r in result:
                photo_user=None
                if r['sender_photo']==None:
                        photo_user=None
                else:
                        photo_user=f"http://localhost:9000/fotografije/{r['sender_photo']}"

                notifications.append({
                        "id":r["id"],
                        "type":r["type"],
                        "is_read":r["is_read"],
                        "created_at":r["created_at"],
                        "sender_id":r["sender_id"],
                        "sender_username":r["sender_username"],
                        "sender_first_name":r["sender_first_name"],
                        "sender_last_name":r["sender_last_name"],
                        "sender_photo":photo_user,
                        "post_id":r["post_id"],
                        "comment_id":r["comment_id"],
                        "not_readed":r['count_not_readed_notifications']
                })
        
        return notifications

async def deleteNotifications(userId,session):
       result = await session.run(
              """
                MATCH (user:User{id:$userId})
                MATCH (n:Notification)-[:NOTIFICATION_FOR]->(user)
                DETACH DELETE n

              """,
              userId=userId
              
       )
