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
  @Output() closePopUp =new EventEmitter
  model:boolean=false
  constructor(private userService:User){

  }
  ngOnInit(): void {
        
  }


  newComment(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.createComment(this.text,this.photo,this.postId!,token).subscribe(res=>{
            console.log("Izvrseno je",res)
          })
        }
  }

  popUpClose(){
        this.model=false
        this.closePopUp.emit()
  
  }


}
