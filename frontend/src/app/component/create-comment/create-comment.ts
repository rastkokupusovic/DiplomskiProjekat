import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { User } from '../../service/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-comment',
  imports: [CommonModule,FormsModule],
  templateUrl: './create-comment.html',
  styleUrl: './create-comment.css',
})
export class CreateComment implements OnInit{
  text:string=''
  photo!:string | null
  @Input() postId!:string | null
  @Input() commentId!:string | null
  @Output() closePopUp =new EventEmitter
  @Output() createdCommentToPost = new EventEmitter
  @Output() createdCommentToComment = new EventEmitter

  model:boolean=false
  constructor(private userService:User){

  }
  ngOnInit(): void {
        
  }

  createComment(){
    if (this.postId==null){
        this.newCommentToComment()
      
    }else if(this.commentId==null){
        this.newCommentToPost()
        
    }
  }

  newCommentToPost(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.createComment(this.text,this.photo,this.postId!,token).subscribe(res=>{
            console.log("Izvrseno je",res)
             this.createdCommentToPost.emit(res)
             this.popUpClose()
          })
        }
  }
  newCommentToComment(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.createCommentToComment(this.text,this.photo,this.commentId!,token).subscribe(res=>{
            console.log("Izvrseno je",res)
                 this.createdCommentToComment.emit(res)
                  this.popUpClose()
          })
        }
  }
  popUpClose(){
        this.model=false
        this.closePopUp.emit()
  
  }


}
