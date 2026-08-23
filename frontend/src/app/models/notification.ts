export interface Notification {
    id:string
    type:string
    is_read:boolean
    sender_id:string
    sender_username:string
    sender_first_name:string
    sender_last_name:string
    sender_photo:string
    post_id:string | null
    comment:string | null
    created_at:string
    
}