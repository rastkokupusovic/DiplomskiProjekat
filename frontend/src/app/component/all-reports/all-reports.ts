import { Component, OnInit, signal } from '@angular/core';
import { GetReport } from '../../models/report';
import { ReportService } from '../../service/report-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-all-reports',
  imports: [CommonModule,FormsModule],
  templateUrl: './all-reports.html',
  styleUrl: './all-reports.css',
})
export class AllReports implements OnInit {
  constructor(private reportService:ReportService,private router:Router){

  }
  list_reports=signal<GetReport[]>([])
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
}
