import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { MutualsModel } from '../../models/user';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mutuals',
  imports: [CommonModule],
  templateUrl: './mutuals.html',
  styleUrl: './mutuals.css',
})
export class Mutuals implements OnInit{
  constructor(private userService:User,private router:Router){

  }
  ngOnInit(): void {
     this.getMutuals()
  }
  listMutuals=signal<MutualsModel[] | null>(null)

  getMutuals(){
     const token = localStorage.getItem("access_token")

     if (token != null ){
     
      this.userService.getMutuals(token).subscribe(rs=>{
          this.listMutuals.set(rs)
          return console.log(rs)
      })
    }
  }
   goToProfile(id:string){
       this.router.navigate([`/profile/${id}`])    
  }
   startFollowing(userId:string){
         const token = localStorage.getItem("access_token")
        if (token != null ){
           this.userService.startFollowing(userId,token).subscribe(res=>{
            console.log(userId)
            this.getMutuals()
            return console.log(res)
       

           })
        }
        }
}
