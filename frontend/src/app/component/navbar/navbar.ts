import { Component, OnInit } from '@angular/core';
import { Book } from '../book/book';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../../service/user';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit{
ngOnInit(): void {
  this.isLoggedIn()

}
currentUrl:string=""

isLogged:boolean=false
  constructor(private router:Router,private userService:User){

  }
showBooks:boolean=true
userOptions:boolean=false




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
          this.userOptions=false
        }
      goToFeed(){
        this.router.navigate(['/feed'])
        this.userOptions=false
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

    logout(){
      localStorage.clear()
      this.router.navigate(['/login'])
    }
    isLoggedIn(){
    this.isLogged=this.userService.isLogged()
    console.log(this.isLogged)
   }
   goToBooks(){
     this.router.navigate(['/books'])
     
   }
  get isBookPage(){
  return this.router.url === '/books';
}

   get isFeed(){
  return this.router.url === '/feed';
}
  
} 