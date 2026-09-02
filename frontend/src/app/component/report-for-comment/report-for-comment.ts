import { Component, OnInit, signal } from '@angular/core';
import { ReportCommentModel } from '../../models/report';
import { CommentModel } from '../../models/comment';
import { ReportService } from '../../service/report-service';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../service/post.service';
import { CommonModule } from '@angular/common';
import { DeleteCommentAdmin } from '../delete-comment-admin/delete-comment-admin';

@Component({
  selector: 'app-report-for-comment',
  imports: [CommonModule,DeleteCommentAdmin],
  templateUrl: './report-for-comment.html',
  styleUrl: './report-for-comment.css',
})
export class ReportForComment implements OnInit{

ngOnInit(): void {
      this.getReportsForComments()
      this.getCommentById()
  }
  list_reports=signal<ReportCommentModel[]>([])
  postId!:string | null
  commentId!:string | null
  comment=signal<CommentModel | null>(null)
  commentForDelete!:string
  modelDelete:boolean=false
  constructor(private reportService:ReportService,private route:ActivatedRoute,private router:Router,private postService:PostService){
  
  }

  getReportsForComments(){
   this.commentId=this.route.snapshot.paramMap.get('comment_id');
    const token = localStorage.getItem("access_token")

    if (token != null ){
    this.reportService.getReportsForComment(token,this.commentId!).subscribe(res=>{
          this.list_reports.set(res)
    })

  }
}
getCommentById(){
   this.commentId=this.route.snapshot.paramMap.get('comment_id');
   const token = localStorage.getItem("access_token")

    if (token != null ){
      this.postService.getCommentById(this.commentId!,token).subscribe(res=>{
        
          console.log(res)
           this.comment.set(res)
          console.log("comment_id je",this.postId)
          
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
         
          this.getReportsForComments()
        })

  }

}
openDeleteModel(commentId:string){
   this.commentForDelete=commentId
 if(this.modelDelete==false){

  this.modelDelete=true
 }else{
  this.modelDelete=false
 }
}
}