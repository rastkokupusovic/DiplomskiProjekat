import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BookService } from '../../service/book.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-review-admin',
  imports: [FormsModule,CommonModule],
  templateUrl: './delete-review-admin.html',
  styleUrl: './delete-review-admin.css',
})
export class DeleteReviewAdmin {

@Output() popUpClose=new EventEmitter()
  constructor(private bookService:BookService){

  }
  @Input() reviewId!:string
  reason!:string
  deleteReview(){
      const token = localStorage.getItem("access_token")
      if (token != null ){
        this.bookService.deleteReview(this.reviewId,this.reason,token).subscribe(res=>{
           this.popUpClose.emit()
        })
      }
  }
 closePopUp(){
    console.log('brisisii')
    this.popUpClose.emit()
  }
}

