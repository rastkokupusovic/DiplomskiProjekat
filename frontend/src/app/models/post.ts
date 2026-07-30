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
        photo:string | null
}
export interface EditPostModel{
        text_post:string
        photo:string | null
        
}
export interface IsLikedPost{
        isLiked:boolean
}