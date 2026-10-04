import { SafeResourceUrl } from "@angular/platform-browser"

export interface BookModel {
    id:string,
    name:string,
    author:string,
    average_rating:number,
    page_count:string;
    photo:string,
    genre:string,
    description:string,
}
export interface BookModelStatus{
    name:string,
    id:string
    
}

export interface StatusBooks{
    status:string
    books:BookModelStatus[]
    number:number
    description:string
}

export interface BookStatus{
    status:string
    user_id:string
    book_id:string
}
export interface ChangeStatus{
    user_id:string
    book_id:string
    username:string
    book_name:string
}
export interface Genres{
    genre:string
    count:number
}
export interface PopularBooksModel{
    id:string,
    name:string,
    author:string,
    photo:string,
    count:number
}
export interface HighestRatingBooksModel{
    id:string,
    name:string,
    author:string,
    photo:string,
    average_rating:number
}
export interface PopularAuthorsModel{
    author:string,
    count:number
}
export interface NumberOfBooks{
    number_of_books:number
}
export interface BooksForAdminModel{
    id:string,
    name:string,
    author:string,
    average_rating:number,
    page_count:string
    photo:string
    genre:string
    description:string
    number_of_people_reading:number
    number_of_people_done_reading:number
    number_of_reviews:number
    year_released:string
}
export interface EditBookModel{
    name:string,
    author:string,
    year_released:string
    page_count:string,
    genre:string,
    photo:string
    description:string
}