import { Component, OnInit, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Router } from '@angular/router';
import { GetReportComment } from '../../models/report';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-all-reports-comments',
  imports: [CommonModule,FormsModule],
  templateUrl: './all-reports-comments.html',
  styleUrl: './all-reports-comments.css',
})
export class AllReportsComments implements OnInit{

constructor(private reportService:ReportService,private router:Router){

  }
  list_reports=signal<GetReportComment[]>([])
  deleted!:boolean | null
  is_reviewed!:boolean | null
  ngOnInit(): void {
    this.getAllReports()
  }

  getAllReports(){
       const token = localStorage.getItem("access_token")

     if (token != null ){
       this.reportService.getAllReportsForComment(token).subscribe(res=>{
        this.list_reports.set(res)
        console.log(res)
       })
     }
   
  }
  goToReportCommentPage(comment_id:string){

    this.router.navigate([`reportForComment/${comment_id}`])

  }
  sortReports(){
     const token = localStorage.getItem("access_token")

     if (token != null ){
       this.reportService.sortAllCommentsReport(this.deleted,this.is_reviewed,token).subscribe(res=>{
        this.list_reports.set(res)
        console.log(res)
       })
     }
  }
}
