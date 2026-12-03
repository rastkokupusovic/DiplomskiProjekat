import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { AllUsersModel, Role } from '../../models/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { SuspendAccount } from '../suspend-account/suspend-account';

@Component({
  selector: 'app-all-users',
  imports: [CommonModule,FormsModule,SuspendAccount],
  templateUrl: './all-users.html',
  styleUrl: './all-users.css',
})
export class AllUsers implements OnInit{
  rola=Role
  full_name!:string
  modalForSuspension:boolean=false
  user_id!:string
  constructor(private userService:User,private router:Router){

  }
  
  ngOnInit(): void {
    this.getAllUsers()
  }
  deleteSuspension(user_id:string){
     const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.deleteSuspension(user_id,token).subscribe(res=>{
                this.getAllUsers()
                console.log(user_id)
                
          })
        
        }
  }
  listUsers=signal<AllUsersModel[]>([])
  getAllUsers(){
       const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.getAllUsers(token).subscribe(res=>{
                this.listUsers.set(res)
                console.log(res)
          })
        
        }
  }
  giveAdmin(userId:string){
    const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.giveAdminRole(userId,token).subscribe(res=>
          {
            console.log(res)
            this.getAllUsers()
          }   
          )
        }

  }
  searchUsersInTable(){
    const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.searchUsersByAdmin(this.full_name,token).subscribe(res=>
            this.listUsers.set(res)
          
          
          )
         
        }
  }
  goToProfile(userId:string){
      this.router.navigate([`/profile/${userId}`])

  }
  openModalForSuspension(userId:string){
      this.user_id=userId
      console.log(userId)
      console.log(this.user_id)
      if(this.modalForSuspension==false){
        this.modalForSuspension=true
        
      }
    }
}
