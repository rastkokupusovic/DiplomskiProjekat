enum Role {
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
   role:Role,
   password:string,
   photo:string,
   bio:string
   is_active:boolean
}
export interface UserLogin {
    username:string
    password:string
}
export interface LoginResponse{
    access_token:string
}