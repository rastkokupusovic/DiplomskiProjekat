import { Component, OnInit, signal } from '@angular/core';
import { BookService } from '../../service/book.service';
import { Route, Router } from '@angular/router';
import { HighestRatingBooksModel } from '../../models/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-highest-rating',
  imports: [CommonModule],
  templateUrl: './highest-rating.html',
  styleUrl: './highest-rating.css',
})
export class HighestRating implements OnInit{

    ngOnInit(): void {
      this.getAllBooks()

    }
    constructor(private bookService:BookService,private router:Router){

    }
   list_books=signal<HighestRatingBooksModel[] | null>(null)
  getAllBooks(){
    const token = localStorage.getItem("access_token")

     if (token != null ){
     
      this.bookService.getHeighestRatingBooks(token).subscribe(rs=>{
          this.list_books.set(rs)
          return console.log(rs)
      })
    }
  }
  goToBook(id:string){
    this.router.navigate([`/getBook/${id}`])
  }
}
