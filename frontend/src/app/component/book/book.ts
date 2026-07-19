import { HttpClient } from '@angular/common/http';
import { Component, OnInit,signal } from '@angular/core';
import { BookService } from '../../service/book.service';
import { BookModel, Genres } from '../../models/book';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HighestRating } from '../highest-rating/highest-rating';
import { PopularAuthors } from '../popular-authors/popular-authors';
import { PopularBooks } from '../popular-books/popular-books';

@Component({
  
  selector: 'app-book',
  imports: [CommonModule,FormsModule,HighestRating,PopularAuthors,PopularBooks],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit{

  constructor(private bookService:BookService,private router:Router){
     
    }
    bookList = signal<BookModel[]>([]);
    filteredBooks=signal<BookModel[]>([])
    genres=signal<Genres[]>([])
    name=''
    author_name=''
    selectedGenre=''
    lower_value=0
    higher_value=10
     ngOnInit() {
       
          this.getAllBooks()
          this.getAllGenres()
    }

  clickBookProfile(bookId:string){
        this.router.navigate([`/getBook/${bookId}`])
            
  }
  getAllBooks(){
     this.bookService.getBook().subscribe((result:any)=>{
             this.bookList.set(result.books || []);
            console.log(result)
     })
  }
  searchBook(){
      this.bookService.getBooksByName(this.name,this.author_name,this.lower_value,this.higher_value,this.selectedGenre).subscribe(res=>{
               this.bookList.set(res)
             console.log(res)
             console.log(this.selectedGenre)
        }
            
      
      )
  }
  getAllGenres(){
    this.bookService.getAllGenres().subscribe(res=>{
      this.genres.set(res)
    })
  }
 
}