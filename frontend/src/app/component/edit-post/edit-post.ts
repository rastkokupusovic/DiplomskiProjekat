import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { User } from '../../service/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../service/post.service';
import { EditPostModel } from '../../models/post';

@Component({
  selector: 'app-edit-post',
  imports: [CommonModule,FormsModule],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit {
  @Input() post_id!:string 
 
  model:boolean = false
  post=signal<EditPostModel>({
    text_post:'',
    photo:''
  })
  @Output() editedPost = new EventEmitter
  @Output() closePopUp=new EventEmitter
  constructor(private userService:User,private postService:PostService){

  }
  ngOnInit(): void {
    this.getInformation()
  }
  selectedFile: File | null = null;
   onFileSelected(event:Event){
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length>0){
      this.selectedFile=input.files[0]
      }

    }
  editPost(){
      const token = localStorage.getItem("access_token")
      if (token != null ){
          const p = this.post()
          this.userService.editPost(p.text_post,this.selectedFile,this.post_id,token).subscribe(res=>{
            console.log("Izvrseno je",res)
            this.editedPost.emit()
          
            this.popUpClose()
          })
        }
  }
   popUpClose(){
        
        this.model=false
        this.closePopUp.emit()

  }
  getInformation(){
    const token = localStorage.getItem("access_token")
    if (token !=null){
          this.postService.getInformationById(this.post_id,token).subscribe(res=>{
              this.post.set(res)
          })
    }
   
  }
}
