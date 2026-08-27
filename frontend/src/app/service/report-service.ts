import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GetReport, ReportModel, ReportPostModel, Type } from '../models/report';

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
}
