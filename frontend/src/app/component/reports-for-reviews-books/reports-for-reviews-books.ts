import { Component, OnInit, signal } from '@angular/core';
import { ReportReviewModel } from '../../models/report';
import { ReviewResponse } from '../../models/reviews';
import { ReportService } from '../../service/report-service';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../service/post.service';
import { BookService } from '../../service/book.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DeleteReviewAdmin } from '../delete-review-admin/delete-review-admin';

@Component({
  selector: 'app-reports-for-reviews-books',
  imports: [CommonModule,FormsModule,DeleteReviewAdmin],
  templateUrl: './reports-for-reviews-books.html',
  styleUrl: './reports-for-reviews-books.css',
})
export class ReportsForReviewsBooks implements OnInit{
ngOnInit(): void {
      this.getReportsForReview()
    this.getReviewById()  
  }
  list_reports=signal<ReportReviewModel[]>([])
  reviewId!:string | null
  review=signal<ReviewResponse | null>(null)
  reviewForDelete!:string
  modelDelete:boolean=false
  constructor(private reportService:ReportService,private route:ActivatedRoute,private router:Router,private bookService:BookService){
  
  }

  getReportsForReview(){
   this.reviewId=this.route.snapshot.paramMap.get('review_id');
    const token = localStorage.getItem("access_token")

    if (token != null ){
    this.reportService.getReportsForReview(token,this.reviewId!).subscribe(res=>{
          this.list_reports.set(res)
    })

  }
}
getReviewById(){
   this.reviewId=this.route.snapshot.paramMap.get('review_id');
   const token = localStorage.getItem("access_token")

    if (token != null ){
      this.bookService.getReviewById(this.reviewId!,token).subscribe(res=>{
          this.review.set(res)
          console.log(res)
          console.log("post_id je",this.reviewId)
            console.log("SIGNAL:", this.review());
            console.log("USERNAME:", this.review()?.username);
          
      })
    }
}
goToProfile(userId:string){
  this.router.navigate([`/profile/${userId}`])
}
checkReport(reportId:string){
   const token = localStorage.getItem("access_token")
   if (token != null ){
        this.reportService.checkReport(reportId,token).subscribe(res=>{
          console.log(res)
          this.getReportsForReview()
        })

  }

}
openDeleteModel(reviewId:string){
   this.reviewForDelete=reviewId
 if(this.modelDelete==false){

  this.modelDelete=true
 }else{
  this.modelDelete=false
 }
}
}

