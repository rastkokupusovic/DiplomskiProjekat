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
  constructor(private userService:User){

  }
  @Output() closePopUp =new EventEmitter
  @Output() createdPost=new EventEmitter
  ngOnInit(): void {
    
  }
  newPost(){
       const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.createPost(this.text_post,this.photo,token).subscribe(res=>{
            console.log("Izvrseno je",res)
            this.createdPost.emit()
            this.popUpClose()
          })
        }
  }
  popUpClose(){
        this.model=false
        this.closePopUp.emit()

  }
  
}
