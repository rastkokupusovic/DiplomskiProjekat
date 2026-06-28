import { Component, OnInit,signal } from '@angular/core';
import { User } from '../../service/user';
import { ActivatedRoute, Route } from '@angular/router';
import { ReviewResponse } from '../../models/reviews';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reviews-by-user',
  imports: [CommonModule],
  templateUrl: './reviews-by-user.html',
  styleUrl: './reviews-by-user.css',
})
export class ReviewsByUser implements OnInit{
  
  constructor(private userService:User,private route:ActivatedRoute){

  }
  ngOnInit(): void {
        this.getReviewsByUser()
      }
   
   list_reviews=signal<ReviewResponse[] | null>(null)
   userId!:string  | null
   getReviewsByUser(){
           const token = localStorage.getItem("access_token")

     if (token != null ){
             this.userId=this.route.snapshot.paramMap.get('id')   
        this.userService.getReviewsByUser(this.userId!,token).subscribe(res=>{
          this.list_reviews.set(res)
        })
   }   
}
}
