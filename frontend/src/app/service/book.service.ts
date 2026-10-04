import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookModel, BooksForAdminModel, EditBookModel, Genres, HighestRatingBooksModel, NumberOfBooks, PopularAuthorsModel, PopularBooksModel } from '../models/book';
import { Book } from '../component/book/book';
import { DeleteReview, NumberOfDeletedReviews, NumberOfReviews, ReviewResponse } from '../models/reviews';
import { BooksForAdmin } from '../component/books-for-admin/books-for-admin';
import { deletePost } from '../models/post';

@Injectable({
  providedIn: 'root',
})
export class BookService {
 constructor(private http:HttpClient){

 }
    
    apiBook:string="http://127.0.0.1:8080/books"
    getBook(token:string){
         const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
          return this.http.get<BookModel[]>(this.apiBook+`/get_all_books`,{headers})

    }
    getBookById(id:string){
          
          return this.http.get<BookModel>(this.apiBook+`/get_book_by_id?book_id=${id}`)
    }
    getReviewsByBookId(id:string){
      return this.http.get<ReviewResponse[]>(this.apiBook+`/get_reviews_by_book?book_id=${id}`)
    }
    searchBooks(name:string,author:string,lower_value:number,higher_value:number,genre:string,token:string){
         const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<BookModel[]>(this.apiBook+`/get_book_by_name_and_author?lower_value=${lower_value}&higher_value=${higher_value}&name=${name}&author=${author}&genre=${genre}`,{headers})
    }
    getAllGenres(){
      return this.http.get<Genres[]>(this.apiBook+`/all_genres`)
    }
     getPopularBooks(token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<PopularBooksModel[]>(this.apiBook+`/popular_books`,{headers})
    }
    getHeighestRatingBooks(token:string){
          const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<HighestRatingBooksModel[]>(this.apiBook+`/highest_rating`,{headers})
    }
     getPopularAuthors(token:string){
      const headers = new HttpHeaders({
        'Authorization':`Bearer ${token}`
      })
      return this.http.get<PopularAuthorsModel[]>(this.apiBook+`/popular_authors`,{headers})
    }
    getReviewByRating(rate:number,bookId:string,token:string){
       const headers = new HttpHeaders({
        'Authorization':`Bearer ${token}`
      })
      if (typeof(rate)!='number'){
          return this.http.get<ReviewResponse[]>(this.apiBook+`/get_reviews_by_book?book_id=${bookId}`)
      }
      return this.http.get<ReviewResponse[]>(this.apiBook+`/get_reviews_by_rating?rate=${rate}&bookId=${bookId}`,{headers})
    }
        getNumberOfBooks(token:string){
          const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
      return this.http.get<NumberOfBooks>(this.apiBook+`/get_number_of_books`,{headers})
      }

        getNumberOfReviews(token:string){
          const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
      return this.http.get<NumberOfReviews>(this.apiBook+`/get_number_of_reviews`,{headers})
      }
      getBooksForAdmin(token:string){
          const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
      return this.http.get<BooksForAdminModel[]>(this.apiBook+`/allBooksForAdmin`,{headers})
      }
      deleteBooks(bookId:string,token:string){
          const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
      return this.http.delete<BookModel>(this.apiBook+`/deleteBook?bookId=${bookId}`,{headers})
      }



       createBook(name: string,author:string,year_released:string,page_count:string,average_rating:number,genre:string,description:string ,file: File | null, token: string) {
          const form = new FormData();
      
          form.append('name',name);
          form.append('author',author);
          form.append('year_released',year_released);
          form.append('average_rating',average_rating.toString());
          form.append('genre',genre);
          form.append('page_count',page_count)
          form.append('description',description);

      
          if (file != null) {
            form.append('file', file);
          }
      
          const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
          });
      
          return this.http.post<BookModel>(
            this.apiBook + '/create_book',
            form,
            { headers }
          );
        }
       getReviewById(reviewId:string,token:string){
      const headers = new HttpHeaders({
        'Authorization':`Bearer ${token}`
      })
      return this.http.get<ReviewResponse>(this.apiBook+`/getReviewById?review_id=${reviewId}`,{headers})
    }
    searchBooksByAdmin(name:string,author:string,lower_value:number,higher_value:number,genre:string,token:string){
       const headers = new HttpHeaders({
        'Authorization':`Bearer ${token}`
      })
      return this.http.get<BooksForAdminModel[]>(this.apiBook+`/searchBooksAdmin?lower_value=${lower_value}&higher_value=${higher_value}&name=${name}&author=${author}&genre=${genre}`,{headers})
    }

     editBook(name:string,author:string,year_released:string,page_count:string,description:string,genre:string,file:File | null,book_id:string,token:string){
          const form=new FormData()
          form.append('name',name)
          form.append('author',author)
          form.append('year_released',year_released)
          form.append('page_count',page_count)
          form.append('description',description)
          form.append('book_id',book_id)
          form.append('genre',genre)
          if (file !=null){
             form.append('file',file)
          }
        
          const headers  =new HttpHeaders({
             'Authorization':`Bearer ${token}`
          })
        return this.http.patch<EditBookModel>(this.apiBook+`/edit_book`,form,{headers})
        }
      getBookByIdForEdit(bookId:string,token:string){
               
          const headers  =new HttpHeaders({
             'Authorization':`Bearer ${token}`
          })
      return this.http.get<EditBookModel>(this.apiBook+`/getBookByIdForEdit?bookId=${bookId}`,{headers})
      }

        deleteReview(reviewId:string,reason:string,token:string){
                 const headers = new HttpHeaders({
                'Authorization':`Bearer ${token}`
                 });
                 return this.http.post<DeleteReview>(this.apiBook+`/deleteReviewByAdmin?reviewId=${reviewId}&reason=${reason}`,{},{headers})
            }

             getNumberOfDeletedReviews(token:string){
                        const headers = new HttpHeaders({
                      Authorization: `Bearer ${token}`
                    });
                    return this.http.get<NumberOfDeletedReviews>(this.apiBook+`/get_number_of_deleted_reviews`,{headers})
                    }
            
    }
  
