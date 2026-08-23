import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { Notification } from '../../models/notification';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications implements OnInit{
  
  list_of_notification=signal<Notification[]>([])
  ngOnInit(): void {
    this.getAllNotification()
  }
  constructor(private userService:User){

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
}