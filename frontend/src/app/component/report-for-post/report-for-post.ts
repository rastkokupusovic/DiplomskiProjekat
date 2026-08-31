import { Component, Input, input, OnInit, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Token } from '@angular/compiler';
import { ReportPostModel } from '../../models/report';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PostService } from '../../service/post.service';
import { PostModel } from '../../models/user';
import { DeletePostAdmin } from '../delete-post-admin/delete-post-admin';

@Component({
  selector: 'app-report-for-post',
  imports: [CommonModule,DeletePostAdmin],
  templateUrl: './report-for-post.html',
  styleUrl: './report-for-post.css',
})
export class ReportForPost implements OnInit {
  ngOnInit(): void {
    this.getReportsForPost()
    this.getPostById() 
  }
  list_reports=signal<ReportPostModel[]>([])
  postId!:string | null
  post=signal<PostModel | null>(null)
  postForDelete!:string
  modelDelete:boolean=false
  constructor(private reportService:ReportService,private route:ActivatedRoute,private router:Router,private postService:PostService){
   
  }

  getReportsForPost(){
   this.postId=this.route.snapshot.paramMap.get('post_id');
    const token = localStorage.getItem("access_token")

    if (token != null ){
    this.reportService.getReportsForPost(token,this.postId!).subscribe(res=>{
          this.list_reports.set(res)
          console.log(res)
          console.log(this.list_reports)
    })

  }
}
getPostById(){
   this.postId=this.route.snapshot.paramMap.get('post_id');
   const token = localStorage.getItem("access_token")

    if (token != null ){
      this.postService.getPostByyId(this.postId!,token).subscribe(res=>{
          this.post.set(res)
          console.log(res)
          console.log("post_id je",this.postId)
          
      })
    }
}
goToProfile(userId:string){
  this.router.navigate([`/profile/${userId}`])
}
checkReport(reportId:string){
   const token = localStorage.getItem("access_token")
   if (token != null ){
        this.reportService.checkReport(reportId,token).subscribe(res=>{
          console.log(res)
          this.getReportsForPost()
        })

  }

}
openDeleteModel(postId:string){
   this.postForDelete=postId
 if(this.modelDelete==false){

  this.modelDelete=true
 }else{
  this.modelDelete=false
 }
}
}