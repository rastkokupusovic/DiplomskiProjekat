import { Component, OnInit, signal } from '@angular/core';
import { PopularBooksModel } from '../../models/book';
import { BookService } from '../../service/book.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-popular-books',
  imports: [CommonModule],
  templateUrl: './popular-books.html',
  styleUrl: './popular-books.css',
})
export class PopularBooks implements OnInit {
  constructor(private bookService:BookService,private router:Router){

  }
  ngOnInit(): void {
    this.getAllBooks()
  }
  list_books=signal<PopularBooksModel[] | null>(null)

  getAllBooks(){
    const token = localStorage.getItem("access_token")

     if (token != null ){
     
      this.bookService.getPopularBooks(token).subscribe(rs=>{
          this.list_books.set(rs)
          return console.log(rs)
      })
    }
  }
  goToBook(id:string){
    this.router.navigate([`/getBook/${id}`])
  }
}
