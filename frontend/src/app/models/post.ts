export interface CurrentPost{
    postId:string | null
    open:boolean
}

export interface NumberofCommenets{
        postId:string
        total_comments:number  

}
export interface CreatePost{
        text_post:string
        file:File
}
export interface EditPostModel{
        text_post:string
        photo:string
        
}
export interface IsLikedPost{
        isLiked:boolean
}
export interface LikeList{
    id:string,
    first_name:string,
    last_name:string,
    username:string,
    photo:string
    
}
export interface NumberofPosts{
        number_of_posts:number
}
export interface NumberofDeletedPosts{
        number_of_deleted_posts:number
}
export interface deletePost{
        postId:string,
        reason:string,
        
}