import { Component, Input, input, OnInit, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Token } from '@angular/compiler';
import { ReportPostModel } from '../../models/report';
import { ActivatedRoute, Route } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-report-for-post',
  imports: [CommonModule],
  templateUrl: './report-for-post.html',
  styleUrl: './report-for-post.css',
})
export class ReportForPost implements OnInit {
  ngOnInit(): void {
    
  }
  list_reports=signal<ReportPostModel[]>([])
  postId!:string | null
  constructor(private reportService:ReportService,private route:ActivatedRoute){
    this.getReportsForPost()
  }

  getReportsForPost(){
   this.postId=this.route.snapshot.paramMap.get('post_id');
    const token = localStorage.getItem("access_token")

    if (token != null ){
    this.reportService.getReportsForPost(token,this.postId!).subscribe(res=>{
          this.list_reports.set(res)
    })

  }
}
}