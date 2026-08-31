import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PostService } from '../../service/post.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delete-post-admin',
  imports: [CommonModule,FormsModule],
  templateUrl: './delete-post-admin.html',
  styleUrl: './delete-post-admin.css',
})
export class DeletePostAdmin {

  @Output() popUpClose=new EventEmitter()
  constructor(private postService:PostService){

  }
  @Input() postId!:string
  reason!:string
  deletePost(){
      const token = localStorage.getItem("access_token")
      if (token != null ){
        this.postService.deletePost(this.postId,this.reason,token).subscribe(res=>{
           this.popUpClose.emit()
        })
      }
  }
 closePopUp(){
    console.log('brisisii')
    this.popUpClose.emit()
  }
}
