import { Component, Input, OnInit, Output, signal } from '@angular/core';
import { ActivatedRoute, OutletContext } from '@angular/router';
import { User } from '../../service/user';
import { Comment } from '../../models/comment';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-comments',
  imports: [CommonModule],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments implements OnInit {
  constructor(private userService:User,private route:ActivatedRoute){
  
  }
 
  @Input() postId!:string | null
  list_comments=signal<Comment[] | null>(null)
  view:boolean=false
  currentCommentId!:string | null
  ngOnInit(): void {
      this.getCommentsByPost()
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
            console.log("Lajkovano"+res)
                  this.getCommentsByPost()
        })
      }
    }
    }    

