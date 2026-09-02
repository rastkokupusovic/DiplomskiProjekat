import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GetReport, GetReportComment, GetReportReview, ReportModel, ReportPostModel, ReportReviewModel, Type } from '../models/report';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  constructor(private http:HttpClient){
   
  }
    apiReport:string="http://127.0.0.1:8080/reports"


   createReport(token:string,reason:string,post_id:string,type:Type){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
       return  this.http.post<ReportModel>(this.apiReport+`/report_post?reason=${reason}&post_id=${post_id}&type=${type}`,{},{headers})
   }
   getAllReports(token:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
        return  this.http.get<GetReport[]>(this.apiReport+'/getReports',{headers})
        
   }
   getReportsForPost(token:string,post_id:string){
    const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
      return this.http.get<ReportPostModel[]>(this.apiReport+`/getReportsByPost?post_id=${post_id}`,{headers})
   }

   checkReport(reportId:string,token:string){
    const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
      return this.http.patch<ReportModel[]>(this.apiReport+`/checkReport?reportId=${reportId}`,{},{headers})
   }
    createReportForComment(token:string,reason:string,comment_id:string,type:Type){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
       return  this.http.post<ReportModel>(this.apiReport+`/report_comment?reason=${reason}&comment_id=${comment_id}&type=${type}`,{},{headers})
   }
   getAllReportsForComment(token:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
        return  this.http.get<GetReportComment[]>(this.apiReport+'/getReportsByComments',{headers})
        
   }
    getReportsForComment(token:string,comment_id:string){
    const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
      return this.http.get<ReportPostModel[]>(this.apiReport+`/getReportsByComment?comment_id=${comment_id}`,{headers})
   }
    createReportForReview(token:string,reason:string,review_id:string,type:Type){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
       return  this.http.post<ReportModel>(this.apiReport+`/report_review?reason=${reason}&review_id=${review_id}&type=${type}`,{},{headers})
   }
     getAllReportsForReview(token:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
        return  this.http.get<GetReportReview[]>(this.apiReport+'/getAllReportsByReviews',{headers})
        
   }
   getReportsForReview(token:string,review_id:string){
    const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
      return this.http.get<ReportReviewModel[]>(this.apiReport+`/getReportsByReview?review_id=${review_id}`,{headers})
   }
     sortAllPostReports(deleted:boolean | null,is_reviewed:boolean | null,token:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
        if (deleted ==null){
           return  this.http.get<GetReport[]>(this.apiReport+`/sortReportsPostByStatus?is_reviewed=${is_reviewed}`,{headers})
        }
        else if(is_reviewed==null){
                  return  this.http.get<GetReport[]>(this.apiReport+`/sortReportsPostByStatus?deleted=${deleted}`,{headers})
        }
        else{
          return  this.http.get<GetReport[]>(this.apiReport+`/sortReportsPostByStatus?deleted=${deleted}&is_reviewed=${is_reviewed}`,{headers})
        }

        
   }
    sortAllCommentsReport(deleted:boolean | null,is_reviewed:boolean | null,token:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
        if (deleted ==null){
           return  this.http.get<GetReportComment[]>(this.apiReport+`/sortReportsCommentsByStatus?is_reviewed=${is_reviewed}`,{headers})
        }
        else if(is_reviewed==null){
                  return  this.http.get<GetReportComment[]>(this.apiReport+`/sortReportsCommentsByStatus?deleted=${deleted}`,{headers})
        }
        else{
          return  this.http.get<GetReportComment[]>(this.apiReport+`/sortReportsCommentsByStatus?deleted=${deleted}&is_reviewed=${is_reviewed}`,{headers})
        }

        
   }
     sortAllReviewReports(deleted:boolean | null,is_reviewed:boolean | null,token:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
        if (deleted ==null){
           return  this.http.get<GetReportReview[]>(this.apiReport+`/sortReportsReviewByStatus?is_reviewed=${is_reviewed}`,{headers})
        }
        else if(is_reviewed==null){
                  return  this.http.get<GetReportReview[]>(this.apiReport+`/sortReportsReviewByStatus?deleted=${deleted}`,{headers})
        }
        else{
          return  this.http.get<GetReportReview[]>(this.apiReport+`/sortReportsReviewByStatus?deleted=${deleted}&is_reviewed=${is_reviewed}`,{headers})
        }

        
   }
}
