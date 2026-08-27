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
}


export interface CreateComment{
        text:string
        photo:string | null
}
export interface NumberOfCommenets{
        number_of_comments:number

}