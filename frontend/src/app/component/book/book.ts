import { HttpClient } from '@angular/common/http';
import { Component, OnInit,signal } from '@angular/core';
import { BookService } from '../../service/book.service';
import { BookModel } from '../../models/book';
import { CommonModule } from '@angular/common';

@Component({
  
  selector: 'app-book',
  imports: [CommonModule],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit{

  constructor(private bookService:BookService){
     
    }
     bookList = signal<BookModel[]>([]);
    ngOnInit(): void {
       
        this.bookService.getBook().subscribe((result:any)=>{
             this.bookList.set(result.books || []);
            console.log(result)
        })
    }
}
