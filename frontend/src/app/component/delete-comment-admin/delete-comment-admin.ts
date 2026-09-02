import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PostService } from '../../service/post.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delete-comment-admin',
  imports: [CommonModule,FormsModule],
  templateUrl: './delete-comment-admin.html',
  styleUrl: './delete-comment-admin.css',
})
export class DeleteCommentAdmin {

 @Output() popUpClose=new EventEmitter()
  constructor(private postService:PostService){

  }
  @Input() commentId!:string
  reason!:string
  deletePost(){
      const token = localStorage.getItem("access_token")
      if (token != null ){
        this.postService.deleteComment(this.commentId,this.reason,token).subscribe(res=>{
           this.popUpClose.emit()
        })
      }
  }
 closePopUp(){
    console.log('brisisii')
    this.popUpClose.emit()
  }
}

