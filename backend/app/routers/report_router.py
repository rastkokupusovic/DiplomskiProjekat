from fastapi import APIRouter, Depends, HTTPException, UploadFile, File,Form
from uuid import UUID
from app.models.report import Type


from app.auth.auth import (
   create_token,
   get_current_user,
   get_current_role,
   get_admin,
   

)
from app.services.report_service import createReportForPost,getReports,getReportsByPost,checkReport,createReportComment,getReportsComments,getReportsByComment
from app.db.db import db
router=APIRouter(prefix="/reports",tags=["reports"])

@router.post('/report_post')
async def createReport(reason:str,post_id:UUID,type:Type,current_user=Depends(get_current_user),session=Depends(db.get_session)):
  return await createReportForPost(current_user,reason,type,post_id,session)

@router.get('/getReports')
async def getAllReports(session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReports(session)
@router.get('/getReportsByPost')
async def getReportsByOnePost(post_id,session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsByPost(post_id,session)
@router.patch('/checkReport')
async def checkRep(reportId,current_user=Depends(get_current_user),session=Depends(db.get_session),pos=Depends(get_admin)):
  return await checkReport(current_user,reportId,session)
@router.post('/report_comment')
async def createReportForComment(reason:str,comment_id:UUID,type:Type,current_user=Depends(get_current_user),session=Depends(db.get_session)):
  return await createReportComment(current_user,reason,type,comment_id,session)
@router.get('/getReportsByComments')
async def getAllReportsComments(session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsComments(session)
@router.get('/getReportsByComment')
async def getReportsByOneComment(comment_id,session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsByComment(comment_id,session)