import { Component } from '@angular/core';
import { User } from '../../service/user';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-deactivation-account',
  imports: [FormsModule],
  templateUrl: './deactivation-account.html',
  styleUrl: './deactivation-account.css',
})
export class DeactivationAccount {


    password:string=''
    constructor(private userService:User,private router:Router){

    }

  deactivationAccount(){
     const token = localStorage.getItem("access_token")
     if(token!=null){
      this.userService.deactivationAccount(this.password,token).subscribe(res=>{
        localStorage.clear()
        this.router.navigateByUrl('/login')
        return console.log("Uspesno je")
       
      })
     }
   
    }}