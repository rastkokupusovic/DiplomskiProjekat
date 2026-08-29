import { Component, OnInit, signal } from '@angular/core';
import { GetReport } from '../../models/report';
import { ReportService } from '../../service/report-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TestRequest } from '@angular/common/http/testing';
import { AllReportsComments } from '../all-reports-comments/all-reports-comments';
import { AllUsers } from '../all-users/all-users';
import { AllReportsPosts } from '../all-reports-posts/all-reports-posts';
import { AllReportsReviews } from '../all-reports-reviews/all-reports-reviews';

@Component({
  selector: 'app-all-reports',
  imports: [CommonModule,FormsModule,AllReportsComments,AllReportsPosts,AllReportsReviews],
  templateUrl: './all-reports.html',
  styleUrl: './all-reports.css',
})
export class AllReports implements OnInit {
  constructor(private reportService:ReportService,private router:Router){

  }
  comments:boolean=false
  post:boolean=false
  review:boolean=false
  ngOnInit(): void {
 
  }
  openReportedComments(){
    if (this.comments==false){
      this.comments=true
      this.post=false
      this.review=false
    }else{
   
    }

  }
  openReportedPosts(){
    if (this.post==false){
      this.post=true
      this.comments=false
         this.review=false
    }else{
 
    }
    
  }
   openReportedReviews(){
    if (this.review==false){
      this.review=true
      this.comments=false
         this.post=false
    }else{
      
    }
  }
}
