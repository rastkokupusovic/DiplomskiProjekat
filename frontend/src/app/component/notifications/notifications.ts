import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { Notification } from '../../models/notification';
import { CommonModule } from '@angular/common';
import { Post } from '../post/post';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule,Post],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications implements OnInit{
  
  list_of_notification=signal<Notification[]>([])
  model:boolean=false
  current_post!:string | null
  ngOnInit(): void {
    this.getAllNotification()
  }
  constructor(private userService:User,private router:Router){

  }
  getAllNotification(){

    const token = localStorage.getItem("access_token")

    
     if (token != null){
       const decoded = this.userService.getDecodedAccessToken(token)
         const id = decoded.sub
       this.userService.showNotifications(token).subscribe(res=>{
           this.list_of_notification.set(res)
          console.log("dadada",res)
          console.log("user",this.list_of_notification)

       })  
    }
}
  postModel(postId:string | null){
    this.current_post = postId
    if (this.model==false){
        this.model=true
        console.log('radiddidisdisadisa')
        
    }else{
      this.model=false
      console.log('aha')
    }
  }

  goToProfile(id:string){
      this.router.navigate([`/profile/${id}`])

  }

  deleteAllNotifications(){
     const token = localStorage.getItem("access_token")
        if (token != null ){
        
          this.userService.deleteAllNotifications(token).subscribe(res=>{
            this.getAllNotification()
          })
        
        }
    
  }
}