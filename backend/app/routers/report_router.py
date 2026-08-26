from fastapi import APIRouter, Depends, HTTPException, UploadFile, File,Form
from uuid import UUID



from app.auth.auth import (
   create_token,
   get_current_user,
   get_current_role,
   get_admin,
   

)
from app.services.report_service import createReportForPost,getReports,getReportsByPost
from app.db.db import db
router=APIRouter(prefix="/reports",tags=["reports"])

@router.post('/report_post')
async def createReport(reason:str,post_id:UUID,current_user=Depends(get_current_user),session=Depends(db.get_session)):
  return await createReportForPost(current_user,reason,post_id,session)

@router.get('/getReports')
async def getAllReports(session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReports(session)
@router.get('/getReportsByPost')
async def getReportsByOnePost(post_id,session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsByPost(post_id,session)