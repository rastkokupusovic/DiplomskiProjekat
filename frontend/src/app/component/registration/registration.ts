import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../service/user';

@Component({
  selector: 'app-registration',
  imports: [FormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration implements OnInit {
  constructor(private userService:User){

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



  registration(){
    return this.userService.registration(this.first_name,this.last_name,this.username,this.gmail,this.birth_date,this.role,this.password,this.password2,this.photo,this.bio).subscribe(res=>{
      console.log(res)
           
    }) 
  }
}

