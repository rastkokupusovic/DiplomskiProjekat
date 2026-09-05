from app.models.post import Post
from datetime import datetime
from uuid import UUID
from app.models.report import Type
import uuid
from app.services.notification_service import create_notification
async def createReportForPost(user_id:UUID,reason:str,type:Type,post_id:UUID,session):
        report_id=uuid.uuid4()
        is_reviewed=False
        time_of_report=datetime.now().astimezone().isoformat()

        result = await session.run(
        """
        MATCH(u:User{id:$user_id})
        MATCH(p:Post{id:$post_id})
        WITH u,p
        CREATE (r:Report{id:$report_id,reason:$reason,type:$type,time_of_report:$time_of_report,is_reviewed:$is_reviewed})
        WITH u,p,r
        MERGE (u)-[:CREATE_REPORT]->(r)-[:REPORT_POST]->(p)
        RETURN r.reason as reason
        """,
        user_id=str(user_id),
        reason=reason,
        type=type,
        report_id=str(report_id),
        post_id=str(post_id),
        time_of_report=time_of_report,
        is_reviewed=is_reviewed
        )
        record=await result.single()
        if record is not None:
          return {
            "reason":record['reason']
            }
async def createReportComment(user_id:UUID,reason:str,type:Type,comment_id:UUID,session):
        report_id=uuid.uuid4()
        is_reviewed=False
        time_of_report=datetime.now().astimezone().isoformat()

        result = await session.run(
        """
        MATCH(u:User{id:$user_id})
        MATCH(c:Comment{id:$comment_id})
        WITH u,c
        CREATE (r:Report{id:$report_id,reason:$reason,type:$type,time_of_report:$time_of_report,is_reviewed:$is_reviewed})
        WITH u,c,r
        MERGE (u)-[:CREATE_REPORT]->(r)-[:REPORT_COMMENT]->(c)
        RETURN r.reason as reason
        """,
        user_id=str(user_id),
        reason=reason,
        type=type,
        report_id=str(report_id),
        comment_id=str(comment_id),
        time_of_report=time_of_report,
        is_reviewed=is_reviewed
        )
        record=await result.single()
        if record is not None:
          return {
            "reason":record['reason']
            }

async def createReportReview(user_id:UUID,reason:str,type:Type,review_id:UUID,session):
        report_id=uuid.uuid4()
        is_reviewed=False
        time_of_report=datetime.now().astimezone().isoformat()

        result = await session.run(
        """
        MATCH(u:User{id:$user_id})
        MATCH(re:Review{id:$review_id})
        WITH u,re
        CREATE (r:Report{id:$report_id,reason:$reason,type:$type,time_of_report:$time_of_report,is_reviewed:$is_reviewed})
        WITH u,re,r
        MERGE (u)-[:CREATE_REPORT]->(r)-[:REPORT_REVIEW]->(re)
        RETURN r.reason as reason
        """,
        user_id=str(user_id),
        reason=reason,
        type=type,
        report_id=str(report_id),
        review_id=str(review_id),
        time_of_report=time_of_report,
        is_reviewed=is_reviewed
        )
        record=await result.single()
        if record is not None:
          return {
            "reason":record['reason']
            }


async def getReportsKas(session):
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_POST]->(p:Post)
                WITH u,r,p
                MATCH (uc:User)-[:CREATE_POST]->(p)
                WITH u,r,p,uc,
                COUNT(r) as number_of_reports
                WITH u,r,p,uc,number_of_reports
                RETURN  p.id as post_id,u.id as reporter_id,u.username as reporter_username,u.photo as reporter_photo,r.id as report_id,r.reason as reason,r.time_of_report as time_of_report,r.is_reviewed as is_reviewed,number_of_reports     
                """


        )
       
        lista_reports=[]
        async for r in result:
            photo_user=None
            if r['reporter_photo']==None:
                photo_user=None
            else:
                photo_user=f"http://localhost:9000/fotografije/{r['reporter_photo']}"
            lista_reports.append({
                   "reporter_id":r['reporter_id'],
                   "reporter_username":r['reporter_username'],
                   "reporter_photo":photo_user,
                   "reason":r['reason'],
                   "time_of_report":r['time_of_report'],
                   "post_id":r['post_id'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports']

            })
            print(lista_reports)

        return lista_reports
async def getReports(session):
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_POST]->(p:Post)
                WITH u,r,p

                MATCH (uc:User)-[:CREATE_POST]->(p)
                OPTIONAL MATCH ()-[d:DELETED]->(p)
                WITH u,r,p,uc,
                d IS NOT NULL as IsDeleted
                
               
                RETURN  p.id as post_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,p.time_of_posting as time_of_posting,IsDeleted,COUNT(r) as number_of_reports
                """


        )
       
        lista_reports=[]
        async for r in result:
            
            lista_reports.append({
                  "time_of_posting":r['time_of_posting'],

                  "username":r['username'],
                   "post_id":r['post_id'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports'],
                   "user_id":r["user_id"],
                   'IsDeleted':r['IsDeleted']
            })
            print(lista_reports)

        return lista_reports
async def getReportsByPost(post_id,session):

    result =await session.run(

          """
             MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_POST]->(p:Post{id:$post_id})
        
             WITH u,r,cr,p
             RETURN  u.id as reporter_id,u.username as reporter_username,u.photo as reporter_photo,r.id as report_id,r.reason as reason,r.time_of_report as time_of_report,r.is_reviewed as is_reviewed,r.type as type   

          """,
          post_id=str(post_id)
     )

    list_reports=[] 
    async for r  in result:
        reporter_photo=None
        post_photo=None
        post_user_photo=None
        if r['reporter_photo']==None:
                             reporter_photo=None
        else:
                             reporter_photo=f"http://localhost:9000/fotografije/{r['reporter_photo']}"
     
        list_reports.append({
              
              "reporter_id":r['reporter_id'],
              'reporter_username':r['reporter_username'],
              'reporter_photo':reporter_photo,
              'report_id':r['report_id'],
              'reason':r['reason'],
              'time_of_report':r['time_of_report'],
              'is_reviewed':r['is_reviewed'],
              'type':r['type']
              
         })
    return list_reports
async def checkReport(user_id,reportId,session):
        result=await session.run(

                """
                MATCH(admin:User{id:$user_id})
                MATCH(r:Report{id:$reportId})
                SET r.is_reviewed = true
                WITH r,admin
                MATCH(u:User)-[:CREATE_REPORT]->(r)
                WITH r,admin,u
                RETURN r.reason as reason,r.id as report_id,r.type as type,u.id as reporter
                
                """,
                reportId=reportId,
                user_id=user_id

            
        )
        record=await result.single()
        await create_notification(sender_id=user_id,user_id=record["reporter"],notification_type="report_is_reviewed",session=session,report_id=reportId)   
        return{
               "reason":record['reason'],
                "reporter":record['reporter']
        }
async def getReportsComments(session):
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_COMMENT]->(c:Comment)
                WITH u,r,c
                OPTIONAL MATCH(c)-[:COMMENT_TO]->(p:Post)
                OPTIONAL MATCH(c)-[:TO_COMMENT]->(c2:Comment)
                MATCH (uc:User)-[:CREATE_COMMENT]->(c)
                OPTIONAL MATCH ()-[d:DELETED]->(c)
                WITH u,r,c,uc,p,d IS NOT NULL  as isDeleted,c2
                
                
                RETURN  c.id as comment_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,c.time_of_posting as time_of_posting,COUNT(r) as number_of_reports,p.id as post_id,isDeleted,c2.id as comment_to_comment_id
                """


        )
       
        lista_reports=[]
        async for r in result:
            
            lista_reports.append({
                  "time_of_posting":r['time_of_posting'],

                  "username":r['username'],
                   "comment_id":r['comment_id'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports'],
                   "user_id":r["user_id"],
                   "post_id":r['post_id'],
                   "isDeleted":r['isDeleted'],
                   "comment_to_comment_id":r['comment_to_comment_id']
            })
            print(lista_reports)

        return lista_reports
async def getReportsByComment(comment_id,session):

    result =await session.run(

          """
             MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_COMMENT]->(c:Comment{id:$comment_id})
            
            OPTIONAL MATCH (c)-[:COMMENT_TO]->(p:Post)
             WITH u,r,cr,c,p
             RETURN  u.id as reporter_id,u.username as reporter_username,u.photo as reporter_photo,r.id as report_id,r.reason as reason,r.time_of_report as time_of_report,r.is_reviewed as is_reviewed,r.type as type,p.id as post_id  

          """,
          comment_id=str(comment_id)
     )

    list_reports=[] 
    async for r  in result:
        reporter_photo=None
        post_photo=None
        post_user_photo=None
        if r['reporter_photo']==None:
            reporter_photo=None
        else:
            reporter_photo=f"http://localhost:9000/fotografije/{r['reporter_photo']}"
     
        list_reports.append({
              
              "reporter_id":r['reporter_id'],
              'reporter_username':r['reporter_username'],
              'reporter_photo':reporter_photo,
              'report_id':r['report_id'],
              'reason':r['reason'],
              'time_of_report':r['time_of_report'],
              'is_reviewed':r['is_reviewed'],
              'type':r['type'],
              "post_id":r['post_id']
              
         })
    return list_reports

async def getReportsOfReviews(session):
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_REVIEW]->(rew:Review)
             
                WITH u,r,rew
                MATCH (uc:User)-[:CREATED_REVIEW]->(rew)-[:REVIEW_TO_BOOK]->(b:Book)
                OPTIONAL  MATCH ()-[d:DELETED]->(rew)
                WITH u,r,rew,uc,b,
                d IS NOT NULL as isDeleted
                
               
                RETURN  rew.id as review_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,r.time_of_posting as time_of_posting,COUNT(r) as number_of_reports,b.id as book_id,isDeleted
                """


        )
       
        lista_reports=[]
        async for r in result:
            
            lista_reports.append({
                  "time_of_posting":r['time_of_posting'],

                  "username":r['username'],
                   "review_id":r['review_id'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports'],
                   "user_id":r["user_id"],
                   "book_id":r['book_id'],
                   "isDeleted":r['isDeleted']
            })
            print(lista_reports)

        return lista_reports
async def getReportsByReview(review_id,session):

    result =await session.run(
            
          """
             MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_REVIEW]->(rew:Review{id:$review_id})
             WITH u,cr,r,rew
             MATCH (u2:User)-[:CREATED_REVIEW]->(rew)
             WITH u2,rew,cr,r,u
             MATCH (rew)-[:REVIEW_TO_BOOK]->(b:Book)
             WITH u,u2,r,cr,rew,b
             RETURN  u.id as reporter_id,u.username as reporter_username,u.photo as reporter_photo,r.id as report_id,r.reason as reason,r.time_of_report as time_of_report,r.is_reviewed as is_reviewed,r.type as type,rew.id as review_id,b.id as book_id  

          """,
          review_id=str(review_id)
     )

    list_reports=[] 
    async for r  in result:
        reporter_photo=None
        
        if r['reporter_photo']==None:
            reporter_photo=None
        else:
            reporter_photo=f"http://localhost:9000/fotografije/{r['reporter_photo']}"
     
        list_reports.append({
              
              "reporter_id":r['reporter_id'],
              'reporter_username':r['reporter_username'],
              'reporter_photo':reporter_photo,
              'report_id':r['report_id'],
              'reason':r['reason'],
              'time_of_report':r['time_of_report'],
              'is_reviewed':r['is_reviewed'],
              'type':r['type'],
              "book_id":r['book_id']
              
         })
    return list_reports


async def sortReportsByPosts(session,deleted:bool | None=None,is_reviewed:bool | None=None): 


            result =await session.run(
      
                      """
                      MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_POST]->(p:Post)
                      WITH u,r,p
      
                      MATCH (uc:User)-[:CREATE_POST]->(p)
                      OPTIONAL MATCH ()-[d:DELETED]->(p)
                      WITH u,r,p,uc,
                      d IS NOT NULL as IsDeleted
                      WHERE ($is_reviewed IS NULL  OR r.is_reviewed=$is_reviewed) AND
                            ($deleted IS NULL OR IsDeleted=$deleted)
                     
                      RETURN  p.id as post_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,p.time_of_posting as time_of_posting,IsDeleted,COUNT(r) as number_of_reports
                      """,
                      deleted = deleted,
                      is_reviewed=is_reviewed
      
      
            )
            lista_reports=[]
            async for r in result:
                    
                    lista_reports.append({
                          "time_of_posting":r['time_of_posting'],
        
                          "username":r['username'],
                           "post_id":r['post_id'],
                           "is_reviewed":r['is_reviewed'],
                           "number_of_reports":r['number_of_reports'],
                           "user_id":r["user_id"],
                           'IsDeleted':r['IsDeleted']
                    })
                    print(lista_reports)
        
            return lista_reports


async def sortReportsComment(session,deleted:bool | None=None,is_reviewed:bool | None=None): 
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_COMMENT]->(c:Comment)
                WITH u,r,c
                MATCH(c)-[:COMMENT_TO]->(p:Post)
                MATCH (uc:User)-[:CREATE_COMMENT]->(c)
                OPTIONAL MATCH ()-[d:DELETED]->(c)
                WITH u,r,c,uc,p,d IS NOT NULL  as isDeleted
                 WHERE ($is_reviewed IS NULL  OR r.is_reviewed=$is_reviewed) AND
                        ($deleted IS NULL OR isDeleted=$deleted)
               
                RETURN  c.id as comment_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,c.time_of_posting as time_of_posting,COUNT(r) as number_of_reports,p.id as post_id,isDeleted 
                """,
                is_reviewed=is_reviewed,
                deleted=deleted


        )
       
        lista_reports=[]
        async for r in result:
            
            lista_reports.append({
                  "time_of_posting":r['time_of_posting'],

                  "username":r['username'],
                   "comment_id":r['comment_id'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports'],
                   "user_id":r["user_id"],
                   "post_id":r['post_id'],
                   "isDeleted":r['isDeleted']
            })
            print(lista_reports)

        return lista_reports

async def sortReportsOfReviews(session,deleted:bool | None=None,is_reviewed:bool | None=None):
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_REVIEW]->(rew:Review)
             
                WITH u,r,rew
                MATCH (uc:User)-[:CREATED_REVIEW]->(rew)-[:REVIEW_TO_BOOK]->(b:Book)
                OPTIONAL  MATCH ()-[d:DELETED]->(rew)
                WITH u,r,rew,uc,b,
                d IS NOT NULL as isDeleted
                      WHERE ($is_reviewed IS NULL  OR r.is_reviewed=$is_reviewed) AND
                                        ($deleted IS NULL OR isDeleted=$deleted)
                
               
                RETURN  rew.id as review_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,r.time_of_posting as time_of_posting,COUNT(r) as number_of_reports,b.id as book_id,isDeleted
                """,
                deleted=deleted,
                is_reviewed=is_reviewed


        )
       
        lista_reports=[]
        async for r in result:
            
            lista_reports.append({
                  "time_of_posting":r['time_of_posting'],

                  "username":r['username'],
                   "review_id":r['review_id'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports'],
                   "user_id":r["user_id"],
                   "book_id":r['book_id'],
                   "isDeleted":r['isDeleted']
            })
            print(lista_reports)

        return lista_reports

async def createReportForUser(user_id:UUID,reason:str,type:Type,reported_id:UUID,session):
        report_id=uuid.uuid4()
        is_reviewed=False
        time_of_report=datetime.now().astimezone().isoformat()

        result = await session.run(
        """
        MATCH(u:User{id:$user_id})
        MATCH(reported:User{id:$reported_id})
        WITH u,reported
        CREATE (r:Report{id:$report_id,reason:$reason,type:$type,time_of_report:$time_of_report,is_reviewed:$is_reviewed})
        WITH u,reported,r
        MERGE (u)-[:CREATE_REPORT]->(r)-[:REPORT_USER]->(reported)
        RETURN r.reason as reason
        """,
        user_id=str(user_id),
        reason=reason,
        type=type,
        report_id=str(report_id),
        reported_id=str(reported_id),
        time_of_report=time_of_report,
        is_reviewed=is_reviewed
        )
        record=await result.single()
        if record is not None:
          return {
            "reason":record['reason']
            }
        
async def getReportsByUsers(session):
        result =await session.run(

                """
                MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_USER]->(u2:User)
                WITH u,r,u2

           
                OPTIONAL MATCH ()-[s:SUSPENSION]->(u2)
                WITH u,r,u2,
                 s IS NOT NULL as isSuspended
                
               
                RETURN  r.is_reviewed as is_reviewed,u2.username as username,u2.id as user_id,isSuspended,COUNT(r) as number_of_reports
                """


        )
       
        lista_reports=[]
        async for r in result:
            
            lista_reports.append({
                 

                  "username":r['username'],
                   "is_reviewed":r['is_reviewed'],
                   "number_of_reports":r['number_of_reports'],
                   "user_id":r["user_id"],
                   'isSuspended':r['isSuspended']
            })
            print(lista_reports)

        return lista_reports

async def getReportsByUser(user_id,session):

    result =await session.run(

          """
             MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_USER]->(u2:User{id:$user_id})
            
        
             WITH u,r,u2
             RETURN  u.id as reporter_id,u.username as reporter_username,u.photo as reporter_photo,r.id as report_id,r.reason as reason,r.time_of_report as time_of_report,r.is_reviewed as is_reviewed,r.type as type,u2.id as user_id 

          """,
          user_id=str(user_id)
     )

    list_reports=[] 
    async for r  in result:
        reporter_photo=None
        post_photo=None
        post_user_photo=None
        if r['reporter_photo']==None:
            reporter_photo=None
        else:
            reporter_photo=f"http://localhost:9000/fotografije/{r['reporter_photo']}"
     
        list_reports.append({
              
              "reporter_id":r['reporter_id'],
              'reporter_username':r['reporter_username'],
              'reporter_photo':reporter_photo,
              'report_id':r['report_id'],
              'reason':r['reason'],
              'time_of_report':r['time_of_report'],
              'is_reviewed':r['is_reviewed'],
              'type':r['type'],
              "user_id":r['user_id']
              
         })
    return list_reports