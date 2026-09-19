import { iterator } from "rxjs/internal/symbol/iterator"

export interface CommentOfCommentRead{
    comment_id:string | null
    text:string | null
    time:string | null
    username:string | null
    photo:string | null
    user_photo:string | null
    number_of_comments:number 
    number_of_likes:number | null
    isLiked:boolean,
    is_active:boolean
    isDeleted:boolean
    
}

export interface Comment{
    main_comment_id:string
    text:string
    time:string
    username:string
    photo:string
    user_photo:string
    comments:CommentOfCommentRead[]
    number_of_likes:number
    isLiked:boolean
    is_active:boolean
    user_id:string
    isDeleted:boolean

}

export interface CommentModel{
    comment_id:string
    text:string
    time:string
    username:string
    photo:string
    user_photo:string
    number_of_likes:number
    user_id:string
    isDeleted:boolean

}


export interface CreateComment{
        text:string
        photo:string | null
}
export interface NumberOfCommenets{
        number_of_comments:number

}
export interface DeleteComment{
    reason:string
    comment_id:string
}
export interface NumberOfDeletedComments{
    number_of_deleted_comments:number
}