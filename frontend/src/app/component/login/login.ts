import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../service/user';
import { LoginResponse, UserModel } from '../../models/user';
import {jwtDecode} from 'jwt-decode';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
    username:string = ''
    password:string=''
    login={}
    errorMessage=signal('')
    isLogged = signal(false)
    reason=signal('')
    modelForSuspended=false
    
    constructor(private userService:User,private router:Router){
        this.isLogged = this.userService.isLogged;
    }
    modelForActivating:boolean=false
     loginbody = {
      username:this.username,
      password:this.password
    }
    LogIn(){
      console.log(this.username)
      console.log(this.password)
      console.log(this.loginbody)
      this.loginbody.username=this.username
      this.loginbody.password=this.password
      console.log(this.loginbody)
      this.userService.login(this.loginbody).subscribe({
         next:(res:LoginResponse)=>{
          this.login=res
          localStorage.setItem("username",this.username)
          localStorage.setItem("access_token",res.access_token)
          this.isLogged.set(true)
          this.router.navigate(['/feed'])
         },
         error:(err)=>{
            console.log(err)
            if(err.status==403 && err.error.detail=="This account is not active"){
              this.modelForActivating=true
              
            }else if(err.status==401 || err.status==0){
              console.log(401)
            
            
              
              this.errorMessage.set('Username or password are not correct')
           
            }
            else if (err.error.detail==="You are suspended"){
                console.log("you are suspended")
                this.reasonOfSuspension()
                this.modelForSuspended=true
            }
         }
           
    })
  }

    activateUser(){
        this.userService.activateAccount(this.username,this.password).subscribe(res=>{
            console.log(res)
            this.LogIn()
        }
            
        )
    }
    reasonOfSuspension(){
      this.userService.getReason(this.username).subscribe(res=>{
        console.log(res)
            this.reason.set(res.reason)
      })
    }
    goToRegistration(){
        this.router.navigate(['registration'])
    }

      }
    
