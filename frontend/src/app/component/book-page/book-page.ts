import { Component, OnInit, Output, signal } from '@angular/core';
import { BookService } from '../../service/book.service';
import { ActivatedRoute, Router } from '@angular/router';
import { BookModel, BookStatus, ChangeStatus } from '../../models/book';
import { CommonModule } from '@angular/common';
import { ReviewResponse } from '../../models/reviews';
import { User } from '../../service/user';
import { CreateReview } from '../create-review/create-review';
import { HighestRating } from '../highest-rating/highest-rating';
import { FormsModule } from '@angular/forms';
import { EditReview } from '../edit-review/edit-review';
import { UserActive } from '../../models/user';
import { ReportReview } from '../report-review/report-review';

@Component({
  selector: 'app-book-page',
  imports: [CommonModule,CreateReview,FormsModule,EditReview,ReportReview],
  templateUrl: './book-page.html',
  styleUrl: './book-page.css',
})
export class BookPage  implements OnInit{
  constructor(private bookService:BookService,private route:ActivatedRoute,private userService:User,private router:Router){

  }
  bookId!:string | null
  book= signal<BookModel | null>(null)
  listReviews=signal<ReviewResponse[] | []>([])
  review=signal<ReviewResponse | null>(null)
  status=signal<BookStatus | null>(null)
  reviewModel:boolean=false
  rate:number=10
  is_active=signal<UserActive | null>(null)
  moreModelDots:boolean=false
  modelEdit:boolean=false
  review_id!:string
  current_review!:string
  rates:number[]=[1,2,3,4,5,6,7,8,9,10]
  current_review_report!:string
  repModel:boolean=false
  status_to_done=signal<ChangeStatus | null>(null)
  ngOnInit(): void {
      this.getBookInformation()
      this.getBookReviews()
      this.getReviewByUser()
      this.getStatusByUser()
  }
  addInList(review:ReviewResponse){

      this.listReviews.update(currentReviews=>[review,...currentReviews]);
      this.getBookReviews()
         this.getReviewByUser()
       this.getBookInformation()
      }
  getBookInformation(){

      this.bookId=this.route.snapshot.paramMap.get('bookId')    
      console.log(this.bookId)
      return this.bookService.getBookById(this.bookId!).subscribe(res=>{
            this.book.set(res)
            console.log(res)
      })
  }
  getBookReviews(){
      this.bookId=this.route.snapshot.paramMap.get('bookId')
      return this.bookService.getReviewsByBookId(this.bookId!).subscribe(res=>{
            this.listReviews.set(res)
            console.log(res)
      })
  }
  getReviewByUser(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.get_review_by_book_user(this.bookId!,token).subscribe(res=>{
             this.review.set(res)
          })
        }
  
  }
  isMyReview(userId:string){
      const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)

      const id = decoded.sub
      if (id==userId){
        return true
      }
      
     }
      return false 
    }
  getStatusByUser(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.get_status_by_book_user(this.bookId!,token).subscribe(res=>{
             this.status.set(res)
          })
        }
  
  }
  createReviewModel(){
      this.reviewModel=true
  }
  closeReviewModel(){
    this.reviewModel=false
  }
  changeStatusToDone(){
       const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.changeStatusOfBookToDone(this.bookId!,token).subscribe(res=>{
             this.status_to_done.set(res)
                 this.getStatusByUser()
          })
        }
  }
   changeStatusToPlanning(){
       const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.changeStatusOfBookToPlanningToRead(this.bookId!,token).subscribe(res=>{
             this.status_to_done.set(res)
                 this.getStatusByUser()
          })
        }
  }
   changeStatusToReading(){
       const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.changeStatusOfBookToReading(this.bookId!,token).subscribe(res=>{
             this.status_to_done.set(res)
                 this.getStatusByUser()
          })
        }
  }
  filterByRateReview(){
      this.bookId=this.route.snapshot.paramMap.get('bookId')
       const token = localStorage.getItem("access_token")
       if (token != null ){
          this.bookService.getReviewByRating(this.rate!,this.bookId!,token).subscribe(res=>{
                 this.listReviews.set(res)
                 console.log("ispisidsdsdsdsdadasdsdsa")
                 console.log(this.listReviews())
              
          })
        }
  }
  goToProfile(user_id:string){
    this.router.navigate([`/profile/${user_id}`])
  }
  moreModel(review_id:string){
        this.current_review=review_id
        console.log(this.current_review)
        if(this.moreModelDots==false){
          this.moreModelDots=true
        }else{
          this.moreModelDots=false
        }
  }
   modelForEditReview(review_id:string){
       
            this.review_id = review_id
            console.log(review_id)
            if(this.modelEdit==false){
              this.modelEdit=true
              this.moreModelDots=false
            }else{
              this.modelEdit=false
            }
          }
      isUserActiv(userId:string){
          
          this.userService.isUserActive(userId).subscribe(res=>{
                this.is_active.set(res)
                
                
          })
        }
         reportModel(reviewId:string){
        console.log("kliknuo sam")
        this.current_review_report=reviewId
        console.log("taj je",this.current_review)
        if(this.repModel==false){
          this.repModel=true
        }else{
          this.repModel=false
        }
        
      }
}
