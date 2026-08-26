import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GetReport, ReportModel, ReportPostModel } from '../models/report';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  constructor(private http:HttpClient){
   
  }
    apiReport:string="http://127.0.0.1:8080/reports"


   createReport(token:string,reason:string,post_id:string){
        const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
       return  this.http.post<ReportModel>(this.apiReport+`/report_post?reason=${reason}&post_id=${post_id}`,{},{headers})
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
}
