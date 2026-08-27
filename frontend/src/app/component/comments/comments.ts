import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { ActivatedRoute, OutletContext } from '@angular/router';
import { User } from '../../service/user';
import { Comment } from '../../models/comment';
import { CommonModule } from '@angular/common';
import { CreateComment } from '../create-comment/create-comment';
import { ReportComment } from '../report-comment/report-comment';
import { SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-comments',
  imports: [CommonModule,CreateComment,ReportComment],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments implements OnInit {
  constructor(private userService:User,private route:ActivatedRoute){
  
  }
 
  @Input() postId!:string | null
  moreModelDots:boolean=false
  list_comments=signal<Comment[] | []>([])
  view:boolean=false
  currentCommentId!:string | null
  currentComment!:string | null
  createCommentModel:boolean=false
  replyCommentId!:string | null
  current_comment_dots!:string | null
  current_comment_report!:string| null
  repModel:boolean=false
  @Output() addedComment=new EventEmitter
  ngOnInit(): void {
      this.getCommentsByPost()
          }


  add_comment(comment:Comment){
    this.list_comments.update(current=>[comment,...current])
     this.getCommentsByPost()
    this.addedComment.emit()
     
  }
  getCommentsByPost(){
        const token = localStorage.getItem("access_token")
        console.log("iz komentara"+this.postId)
        if (token != null ){
       
        this.userService.getCommentsByPost(this.postId!,token).subscribe(res=>{
            this.list_comments.set(res)
            console.log(res)
      })
        }
  }
  viewMore(commentId:string | null){
        this.currentCommentId=commentId
    }
    
  viewLess(){
      this.currentCommentId=null
  }    
    
    likeComment(commentId:string | null){
      const token = localStorage.getItem("access_token")
      if (token!=null){
        this.userService.likeComment(commentId,token).subscribe(res=>{
            console.log(res)
                  this.getCommentsByPost()
        })
      }
    }
     unlikeComment(id:string | null){
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.unlikeComment(id!,token).subscribe(res=>{

                        this.getCommentsByPost()
            })

        
        }
   
  
      }
      createModelComment(comment_id:string | null){
         this.replyCommentId=comment_id
         console.log(this.replyCommentId)
      if (this.createCommentModel===false){
            this.createCommentModel=true
      }else{
        this.createCommentModel=false
      }

  }    

  moreModel(commentId:string | null){
  
    if (this.moreModelDots===false){
         this.current_comment_dots=commentId
         this.moreModelDots=true
    }else{
      this.moreModelDots=false
    }
   
    
  
  }

  
  

  reportModel(comment_id:string | null){
        this.current_comment_report=comment_id
        if(this.repModel==false){
          this.repModel=true
        }else{
          this.repModel=false
        }
    }    

  }