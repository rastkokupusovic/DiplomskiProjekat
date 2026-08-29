import { Component, OnInit, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Router } from '@angular/router';
import { GetReportComment } from '../../models/report';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-reports-comments',
  imports: [CommonModule],
  templateUrl: './all-reports-comments.html',
  styleUrl: './all-reports-comments.css',
})
export class AllReportsComments implements OnInit{

constructor(private reportService:ReportService,private router:Router){

  }
  list_reports=signal<GetReportComment[]>([])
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
}
