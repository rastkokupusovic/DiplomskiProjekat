import { Component, OnInit } from '@angular/core';
import { User } from '../../service/user';
import {jwtDecode} from 'jwt-decode';
@Component({
  selector: 'app-feed',
  imports: [],
  templateUrl: './feed.html',
  styleUrl: './feed.css',
})
export class Feed  implements OnInit{
  constructor(private userService:User){

  }
 
  ngOnInit(): void {
     this.get_my_informations()
  }
  
get_my_informations(){
     const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const id = decoded.sub
       this.userService.getInformation(id,token).subscribe(res=>{
          let user = res
          console.log(user)
       })  
    }
    }
}


