import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookModel } from '../models/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
 constructor(private http:HttpClient){

 }
    getBook():Observable<BookModel[]>{
          return this.http.get<BookModel[]>("http://127.0.0.1:8080/books/get_all_books")

    }
}
