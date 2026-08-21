import { Component, OnInit,signal } from '@angular/core';
import { User } from '../../service/user';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { ReviewResponse } from '../../models/reviews';
import { CommonModule } from '@angular/common';
import { EditReview } from '../edit-review/edit-review';

@Component({
  selector: 'app-reviews-by-user',
  imports: [CommonModule,EditReview],
  templateUrl: './reviews-by-user.html',
  styleUrl: './reviews-by-user.css',
})
export class ReviewsByUser implements OnInit{
  
  constructor(private userService:User,private route:ActivatedRoute,private router:Router){

  }
  ngOnInit(): void {
        this.getReviewsByUser()
      }
   
   list_reviews=signal<ReviewResponse[] | null>(null)
   userId!:string  | null
   reviewModel:boolean=false
  rate:number=10
  moreModelDots:boolean=false
  modelEdit:boolean=false
  review_id!:string
  current_review!:string
   getReviewsByUser(){
           const token = localStorage.getItem("access_token")

     if (token != null ){
             this.userId=this.route.snapshot.paramMap.get('id')   
        this.userService.getReviewsByUser(this.userId!,token).subscribe(res=>{
          this.list_reviews.set(res)
          console.log(res)
        })
   }   
}
 moreModel(review_id:string){
        this.current_review=review_id
        if(this.moreModelDots==false){
          this.moreModelDots=true
        }else{
          this.moreModelDots=false
        }
  }
   modelForEditReview(review_id:string){
       
            this.review_id = review_id
            if(this.modelEdit==false){
              this.modelEdit=true
            }else{
              this.modelEdit=false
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
      goToProfile(user_id:string){
    this.router.navigate([`/profile/${user_id}`])
  }
  goToBookPage(bookId:string){
    this.router.navigate([`/getBook/${bookId}`])
  }
}
