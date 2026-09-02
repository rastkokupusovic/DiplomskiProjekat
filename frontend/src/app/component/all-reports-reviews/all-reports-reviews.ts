import { Component, OnInit, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Router } from '@angular/router';
import { GetReportReview } from '../../models/report';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-all-reports-reviews',
  imports: [CommonModule,FormsModule],
  templateUrl: './all-reports-reviews.html',
  styleUrl: './all-reports-reviews.css',
})
export class AllReportsReviews  implements OnInit{

constructor(private reportService:ReportService,private router:Router){

  }
  list_reports=signal<GetReportReview[]>([])
  ngOnInit(): void {
    this.getAllReports()
  }
    deleted!:boolean | null
  is_reviewed!:boolean  | null
  getAllReports(){
       const token = localStorage.getItem("access_token")

     if (token != null ){
       this.reportService.getAllReportsForReview(token).subscribe(res=>{
        this.list_reports.set(res)
        console.log(res)
       })
     }
   
  }
  goToReportPostReview(review_id:string){

    this.router.navigate([`reportForReview/${review_id}`])

  }
   sortReports(){
     const token = localStorage.getItem("access_token")

     if (token != null ){
       this.reportService.sortAllReviewReports(this.deleted,this.is_reviewed,token).subscribe(res=>{
        this.list_reports.set(res)
        console.log(res)
       })
     }
  }
}

