import { Component, OnInit, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Router } from '@angular/router';
import { GetReport } from '../../models/report';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-all-reports-posts',
  imports: [CommonModule,FormsModule],
  templateUrl: './all-reports-posts.html',
  styleUrl: './all-reports-posts.css',
})
export class AllReportsPosts implements OnInit {

constructor(private reportService:ReportService,private router:Router){

  }
  list_reports=signal<GetReport[]>([])
  deleted!:boolean | null
  is_reviewed!:boolean  | null
  ngOnInit(): void {
    this.getAllReports()
  }

  getAllReports(){
       const token = localStorage.getItem("access_token")

     if (token != null ){
       this.reportService.getAllReports(token).subscribe(res=>{
        this.list_reports.set(res)
        console.log(res)
       })
     }
   
  }
  goToReportPostPage(post_id:string){

    this.router.navigate([`reportForPost/${post_id}`])

  }
  sortReports(){
     const token = localStorage.getItem("access_token")

     if (token != null ){
       this.reportService.sortAllPostReports(this.deleted,this.is_reviewed,token).subscribe(res=>{
        this.list_reports.set(res)
        console.log(res)
       })
     }
  }
}
