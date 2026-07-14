import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { UserModel } from '../../models/user';


@Component({
  selector: 'app-settings',
  imports: [],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
    constructor(private userService:User){

    }
    user=signal<UserModel|null>(null)
    ngOnInit(): void {
        this.getMyInformation()
    }
    getMyInformation(){
      const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const id = decoded.sub
       this.userService.getInformation(id,token).subscribe(res=>{
          this.user.set(res)
          console.log(this.user)
       })

     
}
  }
    }
