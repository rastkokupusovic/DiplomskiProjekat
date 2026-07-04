import { NumberSymbol } from "@angular/common";

export interface ReviewResponse{
    id:string
    username:string,
    rate:number,
    description:string
    name:string
}
export interface CreateReview{
    rate:number,
    description:string
}