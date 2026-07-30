import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CreateReview } from '../../models/reviews';
import { User } from '../../service/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-review',
  imports: [CommonModule,FormsModule],
  templateUrl: './edit-review.html',
  styleUrl: './edit-review.css',
})
export class EditReview {
 @Input() review_id !:string

  @Output() reviewEdited=new EventEmitter
  @Output()  closePopUp=new EventEmitter
  model:boolean=false
  review=signal<CreateReview>({
  description:'',
  rate:0
 })
   constructor(private userService:User){

   }
   editReview(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.editReview(this.review_id,this.review().rate,this.review().description,token).subscribe(res=>{
            console.log("Izvrseno je",res)
            this.reviewEdited.emit()
        
          })
        }
  

  }
  popUpClose(){
        
        this.model=false
        this.closePopUp.emit()

  }
}
