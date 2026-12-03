import { withInterceptorsFromDi } from "@angular/common/http"

export enum Role {
    ADMIN,
    USER
}
export interface UserModel{
   id:string,
   first_name:string,
   last_name:string,
   username:string,
   gmail:string,
   birth_date:string,
   role:Role | string,
   password:string,
   photo:string,
   bio:string
   is_active:boolean
    isSuspended:boolean | null
}

export interface UserModelRead{
   id:string,
   first_name:string,
   last_name:string,
   username:string,
   gmail:string,
   birth_date:string,
   role:string,
   password:string,
   photo:string,
   bio:string
   is_active:boolean,
   isSuspended:boolean
}
export interface Registration{
   first_name:string,
   last_name:string,
   username:string,
   gmail:string,
   birth_date:string,
   role:Role,
   password:string,
   password2:string
   photo:string,
   bio:string
}
export interface UserLogin {
    username:string
    password:string
    
}
export interface LoginResponse{
    access_token:string
}
export interface NeumberOfFollowers{
    number_of_followers:number
}
export interface NumberOfFollowing{
    number_of_following:number
}
export interface FollowersList{
    id:string,
    first_name:string,
    last_name:string,
    username:string,
    photo:string
    
}
export interface FollowingList{
    id:string,
    first_name:string,
    last_name:string,
    username:string,
    photo:string
    
}
export interface PostModel{
    id:string,
    username:string,
    user_photo:string | null
    text_post:string
    photo:string
    time_of_posting:string,
    number_of_likes:number,
    number_of_comments:number,
    user_id:string,
    isLiked:boolean,
    myPost:boolean,
    edited_at:string | null,
    isEdited:boolean | null
    isDeleted:boolean | null

}
export interface LikedModel{
    status:boolean
}
export interface DoesFollow{
    current_user_id:string
    other_user_id:string
    isFollowing:boolean
}
export interface UserActive{
    id:string
    is_active:boolean
}
export interface UserModelEdit{
   first_name:string,
   last_name:string,
   username:string,
   gmail:string,
   birth_date:string,
   role:Role | string,
   photo:string,
   bio:string
}
export interface MutualsModel{
    id:string,
    first_name:string,
    last_name:string,
    username:string,
    count_mutuals:number,
    photo:string
}
export interface TopReadersModel{
    id:string,
    first_name:string,
    last_name:string,
    username:string,
    count:number,
    photo:string
}
export interface IsCorrectPassword{
    isCorrect:boolean
}
export interface ProfilePhoto{
    file:File
    user_id:string
}
export interface NumberOfUsers{
     numberOfUsers:number
}
export interface NumberOfDeactivatedUsers{
    numberOfDeactivatedUsers:number
}
export interface AllUsersModel{
   id:string,
   first_name:string,
   last_name:string,
   username:string,
   gmail:string,
   birth_date:string,
   role:string
   is_active:boolean
   is_suspended:boolean
   


}
export interface ReasonModel{

    reason:string
    id:string

}
export interface SuspendAccount{
    reason:string
    user_id:string
}