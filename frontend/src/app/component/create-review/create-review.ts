import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { User } from '../../service/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-review',
  imports: [CommonModule,FormsModule],
  templateUrl: './create-review.html',
  styleUrl: './create-review.css',
})
export class CreateReview implements OnInit{
  rate:number=0
  description:string=''
  model:boolean=false
  @Output() closePopUp =new EventEmitter
  @Input() bookId!:string | null
  @Output() reviewCreated = new EventEmitter
  @Input() bookName!:string | null
  constructor(private userService:User){

  }
  ngOnInit(): void {
    
  }
  newReview(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          console.log(this.description,this.rate)
          this.userService.createReview(this.bookId!,this.rate,this.description,token).subscribe(res=>{
            
            console.log("Izvrseno je",res)
            this.reviewCreated.emit(res)
            this.closePopUp.emit()
          })
        }
  

  }
    popUpClose(){
        this.model=false
        this.closePopUp.emit()
  
  }
}
