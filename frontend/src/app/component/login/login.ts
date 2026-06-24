import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../service/user';
import { LoginResponse, UserModel } from '../../models/user';
import {jwtDecode} from 'jwt-decode';
import { Router } from '@angular/router';

@Component({
  standalone:true,
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
    username:string = ''
    password:string=''
    login={}
    
    constructor(private userService:User,private router:Router){

    }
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
      this.userService.login(this.loginbody).subscribe((res:LoginResponse)=>{
          this.login=res
          localStorage.setItem("username",this.username)
          localStorage.setItem("access_token",res.access_token)
          this.router.navigate(['/feed'])
          
           
    })
        
      }
  }
