import { Component, EventEmitter, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { BookService } from '../../service/book.service';
import { signalGetFn } from '@angular/core/primitives/signals';
import { BooksForAdminModel } from '../../models/book';
import { CommonModule } from '@angular/common';
import { Book } from '../book/book';
import { AddBook } from '../add-book/add-book';

@Component({
  selector: 'app-books-for-admin',
  imports: [CommonModule,AddBook],
  templateUrl: './books-for-admin.html',
  styleUrl: './books-for-admin.css',
})
export class BooksForAdmin implements OnInit{
  ngOnInit(): void {
    this.getAllBooks()
  }

  constructor( private bookService:BookService){

  }
  list_of_books=signal<BooksForAdminModel[]>([])
  model:boolean=false

  addBook(){


  }
  getAllBooks(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
      this.bookService.getBooksForAdmin(token).subscribe(res=>{
          this.list_of_books.set(res)
      })
        }
  }
  deleteBooks(bookId:string){
    const token = localStorage.getItem("access_token")

        if (token != null ){
          this.bookService.deleteBooks(bookId,token).subscribe(res=>{
            console.log(res)
             this.getAllBooks()
          })
        }
     
  }
  addBookModal(){
    this.model=true
  }
  closePopUp(){

  }
}
