import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../service/user';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  imports: [FormsModule,CommonModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration implements OnInit {
  constructor(private userService:User,private router:Router){

  }
  ngOnInit(): void {
    
  }

  first_name:string=''
  last_name:string=''
  username:string=''
  gmail:string=''
  birth_date:string=''
  role:string='user'
  password:string=''
  password2:string=''
  photo:string=''
  bio:string=''
  errorMessage=signal('')
  successRegistration:boolean=false

  registration(){
    if (this.password != this.password2){
          this.errorMessage.set("Passwords need to be same")
          return;

    }
        if (this.password.length<8  || !/[A-Z]/.test(this.password) || !/[!@#$%^&*(),.?":{}|<>_\-]/.test(this.password)){
          this.errorMessage.set("Password need to be in correct form")
        }
         this.successRegistration=true  
        return this.userService.registration(this.first_name,this.last_name,this.username,this.gmail,this.birth_date,this.role,this.password,this.password2,this.photo,this.bio).subscribe({next: res=>{
           
            console.log(res)

      
    },error:(err)=>{

        console.log(err)
        if(err.status==400){
          
          if(err.error.detail==='this username existing in database'){
            console.log('ovaj jeeeeeeeeee')
            this.errorMessage.set('Account with this username already exist')
          }else if(err.error.detail==='this gmail existing in database'){
            this.errorMessage.set('Account with this gmail alreay exists')
          }


        }



    }
    
      
  
  }) 
    
  
}
 goToLogin(){
  this.router.navigate(['/login'])
 }
}

