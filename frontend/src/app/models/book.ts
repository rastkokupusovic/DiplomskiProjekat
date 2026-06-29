export interface BookModel {
    id:string,
    name:string,
    author:string,
    average_rating:number,
    page_count:string
    photo:string
    genre:string
}
export interface BookModelStatus{
    name:string,
    id:string
}

export interface StatusBooks{
    status:string
    books:BookModelStatus[]
    number:number
}