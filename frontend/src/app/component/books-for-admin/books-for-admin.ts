import { Component, EventEmitter, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { BookService } from '../../service/book.service';
import { signalGetFn } from '@angular/core/primitives/signals';
import { BooksForAdminModel, Genres } from '../../models/book';
import { CommonModule } from '@angular/common';
import { Book } from '../book/book';
import { AddBook } from '../add-book/add-book';
import { FormsModule } from '@angular/forms';
import { EditBook } from '../edit-book/edit-book';

@Component({
  selector: 'app-books-for-admin',
  imports: [CommonModule,AddBook,FormsModule,EditBook],
  templateUrl: './books-for-admin.html',
  styleUrl: './books-for-admin.css',
})
export class BooksForAdmin implements OnInit{
  ngOnInit(): void {
    this.getAllBooks()
    this.getAllGenres()
  }

  constructor( private bookService:BookService){

  }
  list_of_books=signal<BooksForAdminModel[]>([])
  model:boolean=false
  editBookModel:boolean=false
   name=''
    author_name=''
    selectedGenre=''
    lower_value=0
    higher_value=10
    genres=signal<Genres[]>([])
    bookId!:string
  addBook(){


  }
   searchBook(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
      this.bookService.searchBooksByAdmin(this.name,this.author_name,this.lower_value,this.higher_value,this.selectedGenre,token).subscribe(res=>{
               this.list_of_books.set(res)
          
             console.log(this.selectedGenre)
      })
            }
            
        
      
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
   getAllGenres(){
    this.bookService.getAllGenres().subscribe(res=>{
      this.genres.set(res)
    })
  }
  goToEdit(bookId:string){
    this.bookId=bookId
    if(this.editBookModel==false){
      this.editBookModel=true
    }
  }
}
