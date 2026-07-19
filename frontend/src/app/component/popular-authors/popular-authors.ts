import { Component, OnInit, signal } from '@angular/core';
import { BookService } from '../../service/book.service';
import { PopularAuthorsModel } from '../../models/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-popular-authors',
  imports: [CommonModule],
  templateUrl: './popular-authors.html',
  styleUrl: './popular-authors.css',
})
export class PopularAuthors implements OnInit{
  ngOnInit(): void {
     this.getPopularAuthors()
  }
  constructor(private bookService:BookService){

  }

  list_authors=signal<PopularAuthorsModel[] | null>(null)
   getPopularAuthors(){
    const token = localStorage.getItem("access_token")

     if (token != null ){
     
      this.bookService.getPopularAuthors(token).subscribe(rs=>{
          this.list_authors.set(rs)
          return console.log(rs)
      })
    }
  }
}
