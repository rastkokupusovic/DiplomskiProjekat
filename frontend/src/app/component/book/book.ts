import { HttpClient } from '@angular/common/http';
import { Component, OnInit,signal } from '@angular/core';
import { BookService } from '../../service/book.service';
import { BookModel } from '../../models/book';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  
  selector: 'app-book',
  imports: [CommonModule,FormsModule],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit{

  constructor(private bookService:BookService,private router:Router){
     
    }
    bookList = signal<BookModel[]>([]);
    filteredBooks=signal<BookModel[]>([])
    name=''
    author_name=''
    lower_value=0
    higher_value=10
     ngOnInit() {
       
          this.getAllBooks()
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
      this.bookService.getBooksByName(this.name,this.author_name,this.lower_value,this.higher_value).subscribe(res=>{
               this.bookList.set(res)
             console.log(res)
        }
            
      
      )
  }
 
}