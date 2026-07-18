import { Component, OnInit, signal } from '@angular/core';
import { TopReadersModel } from '../../models/user';
import { User } from '../../service/user';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-reader',
  imports: [CommonModule],
  templateUrl: './top-reader.html',
  styleUrl: './top-reader.css',
})
export class TopReader implements OnInit{
    ngOnInit(): void {
      this.getTopReaders()
    }
    listReader=signal<TopReadersModel[] | null>(null)

    constructor(private userService:User,private router:Router){

    }
    getTopReaders(){
        const token = localStorage.getItem("access_token")
        console.log("iz komentara"+this)
        if (token != null ){
          this.userService.getTopReaders(token).subscribe(rs=>{
              this.listReader.set(rs)
          })
        
        }
    }
     goToProfile(id:string){
       this.router.navigate([`/profile/${id}`])    
  }
}
