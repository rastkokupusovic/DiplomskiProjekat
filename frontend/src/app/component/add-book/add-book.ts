import { Component, EventEmitter, Output, signal } from '@angular/core';
import { BookModel } from '../../models/book';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../service/book.service';

@Component({
  selector: 'app-add-book',
  imports: [CommonModule,FormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {
  constructor(private bookService:BookService){

  }
  model:boolean=false
  name:string=''
  author:string=''
  year_released:string=''
  average_rating:number=0
  page_count:string=''
  genre:string=''
  description:string=''
  file!:File
  @Output() createdBook=new EventEmitter()
    @Output() closePopUp=new EventEmitter()
   onFileSelected(event:Event){
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length>0){
      this.file=input.files[0]
      }
      
    }

  createBook(){
    const token = localStorage.getItem("access_token")

        if (token != null ){
          this.bookService.createBook(this.name,this.author,this.year_released,this.page_count,this.average_rating,this.genre,this.description,this.file,token).subscribe(res=>{
            console.log(res)
            this.createdBook.emit()
          })

        }



  }
 popUpClose(){
      
      this.closePopUp.emit()

  }
}
