import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { EditBookModel } from '../../models/book';
import { User } from '../user/user';
import { PostService } from '../../service/post.service';
import { BookService } from '../../service/book.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-book',
  imports: [CommonModule,FormsModule],
  templateUrl: './edit-book.html',
  styleUrl: './edit-book.css',
})
export class EditBook {

  @Input() book_id!:string 
 
  model:boolean = false
  book=signal<EditBookModel>({
    name:'',
    author:'',
    year_released:'',
    page_count:'',
    genre:'',
    description:'',
    photo:''
  })
  @Output() editedBook = new EventEmitter
  @Output() closePopUp=new EventEmitter
  constructor(private bookService:BookService,private postService:PostService){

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
  editBook(){
      const token = localStorage.getItem("access_token")
      if (token != null ){
          const b = this.book()
          this.bookService.editBook(b.name,b.author,b.year_released,b.page_count,b.description,b.genre,this.selectedFile,this.book_id,token).subscribe(res=>{
            console.log("Izvrseno je",res)
            this.editedBook.emit()
          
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
          this.bookService.getBookByIdForEdit(this.book_id,token).subscribe(res=>{
              this.book.set(res)
              console.log(res)
          })
    }
   
  }
}
