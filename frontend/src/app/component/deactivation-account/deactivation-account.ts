import { Component, Signal, signal } from '@angular/core';
import { User } from '../../service/user';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-deactivation-account',
  imports: [FormsModule,CommonModule],
  templateUrl: './deactivation-account.html',
  styleUrl: './deactivation-account.css',
})
export class DeactivationAccount {

    confirmation=signal<boolean>(false)
    isCorrect=signal<boolean>(false)
    password:string=''
    message:string=''
    messageAc:boolean=true
    constructor(private userService:User,private router:Router){

    }

  deactivationAccount(){
     const token = localStorage.getItem("access_token")
     if(token!=null){
      
      this.userService.deactivationAccount(this.password,token).subscribe(res=>{
        localStorage.clear()
        this.router.navigateByUrl('/login')
        this.confirmationModel()
        return console.log("Uspesno je")
      
       
      })
     }
   
    }
    checkPassword(){
         const token = localStorage.getItem("access_token")
     if(token!=null){
      this.userService.checkPassword(this.password,token).subscribe(res=>{
        this.isCorrect.set(res.isCorrect)
        this.confirmationModel()
        
      
       
      })
      
     }
     
    }
    confirmationModel(){
      if(this.isCorrect()===true){
        console.log(this.confirmation)
        console.log(this.isCorrect)
        this.confirmation.set(true)
        this.message=''

      }else{
        this.confirmation.set(false)
        this.message='Your password is inncorect'
        console.log(this.password)
        console.log(this.isCorrect)
      }
    }
    
    nO(){
      this.confirmation.set(false)
      this.message=''
    }
  }