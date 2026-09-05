from fastapi import APIRouter, Depends, HTTPException, UploadFile, File,Form
from uuid import UUID
from app.models.report import Type


from app.auth.auth import (
   create_token,
   get_current_user,
   get_current_role,
   get_admin,
   

)
from app.services.report_service import createReportForPost,getReports,getReportsByPost,checkReport,createReportComment,getReportsComments,getReportsByComment,getReportsOfReviews,createReportReview,getReportsByReview,sortReportsByPosts,sortReportsComment,sortReportsOfReviews,createReportForUser,getReportsByUsers,getReportsByUser

from app.db.db import db
router=APIRouter(prefix="/reports",tags=["reports"])

@router.post('/report_post')
async def createReport(reason:str,post_id:UUID,type:Type,current_user=Depends(get_current_user),session=Depends(db.get_session)):
  return await createReportForPost(current_user,reason,type,post_id,session)

@router.post('/report_user')
async def createReportUser(reason:str,reported_id:UUID,type:Type,current_user=Depends(get_current_user),session=Depends(db.get_session)):
  return await createReportForUser(current_user,reason,type,reported_id,session)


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
@router.post('/report_review')
async def createReportForComment(reason:str,review_id:UUID,type:Type,current_user=Depends(get_current_user),session=Depends(db.get_session)):
  return await createReportReview(current_user,reason,type,review_id,session)
@router.get('/getAllReportsByReviews')
async def getAllReportByReviews(session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsOfReviews(session)
@router.get('/getReportsByReview')
async def getReportsForReview(review_id,session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsByReview(review_id,session)
@router.get('/sortReportsPostByStatus')
async def sortReportsPostByStatus(deleted:bool | None=None,is_reviewed:bool | None=None,session=Depends(db.get_session),current=Depends(get_admin)):
  return await sortReportsByPosts(session,deleted,is_reviewed)
@router.get('/sortReportsCommentsByStatus')
async def sortReportsOfComments(deleted:bool | None=None,is_reviewed:bool | None=None,session=Depends(db.get_session),current=Depends(get_admin)):
  return await sortReportsComment(session,deleted,is_reviewed)
@router.get('/sortReportsReviewByStatus')
async def sortReportsReviews(deleted:bool | None=None,is_reviewed:bool | None=None,session=Depends(db.get_session),current=Depends(get_admin)):
  return await sortReportsOfReviews(session,deleted,is_reviewed)
@router.get('/getReportsByUsers')
async def getReportsByUserss(session=Depends(db.get_session),pos=Depends(get_admin)):
  return await getReportsByUsers(session)
@router.get('/getReportsByUser')
async def getReportsForUser(user_id,session=Depends(db.get_session),current_user=Depends(get_admin)):
  return await getReportsByUser(user_id,session)