import { Component, OnInit, signal } from '@angular/core';
import { Book } from '../book/book';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../../service/user';
import { UserModel } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { Notification } from '../../models/notification';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit{
ngOnInit(): void {

  this.get_my_informations()
  this.getAllNotification()
  
}
full_name:string = ""
listUsers=signal<UserModel[] | []>([])
currentUrl:string=""
isLogged = signal(false) 
list_of_notification=signal<Notification[]>([])
searchModal=false
  constructor(private router:Router,private userService:User){
    this.isLogged = this.userService.isLogged;
  }
showBooks:boolean=true
userOptions:boolean=false
 user=signal<UserModel|null>(null)



openBooksPage(){
  this.showBooks=true
}
  userOptionsModal(){
      console.log("radi")
      if(this.userOptions==false){
        this.userOptions=true
      }else{
             this.userOptions=false
      }
  }
      goToSettings(){
          this.router.navigate([`/settings`])
          this.getAllNotification()
          this.hasUnreadNotifications()

          this.userOptions=false
        }
      goToFeed(){
        this.router.navigate(['/feed'])
        this.getAllNotification()
        this.hasUnreadNotifications()
        this.userOptions=false

        }
        goToNotifications(){
          this.router.navigate(['/notifications'])
          this.getAllNotification()
          this.hasUnreadNotifications()
        }
      goToProfile(){
         console.log("profile")
         const token = localStorage.getItem("access_token")
         if (token != null ){
         const decoded = this.userService.getDecodedAccessToken(token)
         const id = decoded.sub
         this.router.navigate([`/profile/${id}`])
         this.userOptions=false
        }
}
     get_my_informations(){
    
    const token = localStorage.getItem("access_token")

     if (token != null){
       const decoded = this.userService.getDecodedAccessToken(token)
         const id = decoded.sub
       this.userService.getInformation(id,token).subscribe(res=>{
           this.user.set(res)

          console.log("user",this.user)

       })  
    }
    }
    logout(){
      localStorage.clear()
      this.user.set(null);
      this.isLogged.set(false)
      this.list_of_notification.set([]);
      this.userOptions=false
      this.router.navigate(['/login'])
    }
  
   goToBooks(){
     this.router.navigate(['/books'])
     this.getAllNotification()
     this.hasUnreadNotifications()
     
   }
  get isBookPage(){
  return this.router.url === '/books';
}

   get isFeed(){
  return this.router.url ==='/feed';
}
  get isNotificationPage(){
    return this.router.url==='/notifications'
  }
  searchUser(){
      const token = localStorage.getItem("access_token")
      
        if (token != null && this.full_name!=''){
          this.userService.searchUsers(this.full_name,token).subscribe(rs=>{
              this.listUsers.set(rs)
              console.log(rs)
          })
        
        }
    }
     goToOtherProfile(id:string){
       this.router.navigate([`/profile/${id}`])    
  }

  getAllNotification(){

    const token = localStorage.getItem("access_token")

    
     if (token != null){
       const decoded = this.userService.getDecodedAccessToken(token)
         const id = decoded.sub
       this.userService.showNotificationsNav(token).subscribe(res=>{
           this.list_of_notification.set(res)
          console.log("dadada",res)
          console.log("user",this.list_of_notification)
        
       })  
    }
}
  hasUnreadNotifications(): boolean {
  return this.list_of_notification().some(not=>not.is_read==false)
}
openSearchModal(){
  if(this.searchModal==false){
    this.searchModal=true
  }else{
    this.searchModal=false
  }
}
} 