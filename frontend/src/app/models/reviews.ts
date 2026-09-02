import { NumberSymbol } from "@angular/common";

export interface ReviewResponse{
    review_id:string
    
    username:string,
    photo:string,
    user_id:string,
    time_of_post:string,
    rate:number,
    description:string
    name:string
    isEdited:boolean
    edited_at:string
    book_id:string
    is_active:boolean
    isDeleted:boolean
}
export interface CreateReview{
    rate:number,
    description:string
}

export interface NumberOfReviews{
    number_of_reviews:number
}
export interface DeleteReview{
    reviewId:string
    reason:string
}
export interface NumberOfDeletedReviews{
    number_of_deleted_reviews:number
}