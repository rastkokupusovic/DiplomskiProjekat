import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { User } from '../../service/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-password',
  imports: [FormsModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})
export class ChangePassword{
    constructor(private userService:User){

    }
    currentPassword=''
    newPassword1=''
    newPassword2=''


    changePassword(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
            this.userService.newPassword(this.newPassword1,this.newPassword2,this.currentPassword,token).subscribe(res=>{
              console.log(res)
            })

        
        }
  

  }
    }


  
