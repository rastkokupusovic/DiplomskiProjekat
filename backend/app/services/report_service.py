from app.models.post import Post
from datetime import datetime
from uuid import UUID
import uuid

async def createReportForPost(user_id:UUID,reason:str,post_id:UUID,session):
        report_id=uuid.uuid4()
        is_reviewed=False
        time_of_report=datetime.now().astimezone().isoformat()

        result = await session.run(
        """
        MATCH(u:User{id:$user_id})
        MATCH(p:Post{id:$post_id})
        WITH u,p
        CREATE (r:Report{id:$report_id,reason:$reason,time_of_report:$time_of_report,is_reviewed:$is_reviewed})
        WITH u,p,r
        MERGE (u)-[:CREATE_REPORT]->(r)-[:REPORT_POST]->(p)
        RETURN r.reason as reason
        """,
        user_id=str(user_id),
        reason=reason,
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
                WITH u,r,p,uc
                
               
                RETURN  p.id as post_id,r.is_reviewed as is_reviewed,uc.username as username,uc.id as user_id,p.time_of_posting as time_of_posting,COUNT(r) as number_of_reports  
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
                   "user_id":r["user_id"]
            })
            print(lista_reports)

        return lista_reports
async def getReportsByPost(post_id,session):

    result =await session.run(

          """
             MATCH (u:User)-[cr:CREATE_REPORT]->(r:Report)-[:REPORT_POST]->(p:Post{id:$post_id})
             MATCH (u2:User)-[CREATE_POST]->(p)
             WITH u,u2,r,cr,p
             RETURN  p.id as post_id,p.photo as post_photo,p.text_post as text_post,u.id as reporter_id,u.username as reporter_username,u.photo as reporter_photo,r.id as report_id,r.reason as reason,r.time_of_report as time_of_report,r.is_reviewed as is_reviewed,
             u2.id as post_user_id,u2.photo as post_user_photo,u2.username as post_username   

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
        if  r['post_photo']==None:
            post_photo=None
        else:
            post_photo=f"http://localhost:9000/fotografije/{r['post_photo']}"

        if r['post_user_photo']==None:
            post_user_photo=None
        else:
            post_user_photo=f"http://localhost:9000/fotografije/{r['post_user_photo']}"
        list_reports.append({
              "post_id":r['post_id'],
               "text_post":r['text_post'],
               "post_photo":post_photo,
              "reporter_id":r['reporter_id'],
              'reporter_username':r['reporter_username'],
              'reporter_photo':reporter_photo,
              'report_id':r['report_id'],
              'reason':r['reason'],
              'time_of_report':r['time_of_report'],
              'is_reviewed':r['is_reviewed'],
              'post_user_id':r['post_user_id'],
              'post_user_photo':post_user_photo,
              'post_username':r['post_username']
              
         })
        return list_reports

