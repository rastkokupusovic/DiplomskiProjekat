import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { BookService } from '../../service/book.service';
import { BookModel } from '../../models/book';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector: 'app-book',
  imports: [CommonModule],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit{
  bookList:BookModel[]=[]
  constructor(private bookService:BookService){

    }
    ngOnInit(): void {
        this.bookService.getBook().subscribe((result:any)=>{
            this.bookList=result.books
            console.log(result)
        })
    }
}
