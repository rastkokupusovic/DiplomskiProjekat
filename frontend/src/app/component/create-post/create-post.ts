import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../service/user';

@Component({
  selector: 'app-create-post',
  imports: [CommonModule,FormsModule],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})
export class CreatePost implements OnInit{
  text_post:string=''
  photo!:string | null 
  model:boolean=false
  file!:File
  constructor(private userService:User){

  }
  @Output() closePopUp =new EventEmitter
  @Output() createdPost=new EventEmitter
  ngOnInit(): void {
    
  }
   onFileSelected(event:Event){
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length>0){
      this.file=input.files[0]
      }
      
    }
  newPost(){
       const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.createPost(this.text_post,this.file,token).subscribe(res=>{
            console.log("Izvrseno je",res)
            this.createdPost.emit(res)
            this.popUpClose()
          })
        }
  }
  popUpClose(){
        this.model=false
        this.closePopUp.emit()

  }
  
}
