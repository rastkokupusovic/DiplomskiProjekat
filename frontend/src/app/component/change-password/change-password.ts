import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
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
    isCorrect:boolean=false
    message=signal('')
     checkPassword(){
         const token = localStorage.getItem("access_token")
     if(token!=null){
      this.userService.checkPassword(this.currentPassword,token).subscribe(res=>{
        this.isCorrect=res.isCorrect
        console.log(this.currentPassword)
      
        
      
       
      })
      
     }
  
    }

    changePassword(){
      const token = localStorage.getItem("access_token")
       
        if (token != null){
              this.userService.checkPassword(this.currentPassword,token).subscribe(res=>{
              this.isCorrect=res.isCorrect
              console.log(this.currentPassword)
              console.log(this.isCorrect)
              if (res.isCorrect===true && this.newPassword1===this.newPassword2){
                     this.userService.newPassword(this.newPassword1,this.newPassword2,this.currentPassword,token).subscribe(res=>{
              console.log(res)
              this.message.set('Succesfully changed')
              console.log(this.message)
              
              })

        
            
        }else{
              this.message.set('Please verify the entered information.')
        }
  
      })
  }
 
    }

  }
  
