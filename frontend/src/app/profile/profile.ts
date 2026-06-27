import { Component, OnInit,signal,Input, Output, EventEmitter } from '@angular/core';
import { User } from '../service/user';
import { CommonModule } from '@angular/common';
import { NeumberOfFollowers, NumberOfFollowing, UserModel } from '../models/user';
import { ActivatedRoute, Router } from '@angular/router';
import { ListOfFollowers } from '../component/list-of-followers/list-of-followers';
import { ListOfFollowing } from '../component/list-of-following/list-of-following';

@Component({
  selector: 'app-profile',
  standalone:true,
  imports: [CommonModule,ListOfFollowers,ListOfFollowing],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
 
  constructor(private userService:User,private route:ActivatedRoute,private router:Router){
  
  }
  user=signal<UserModel|null>(null)

  number_of_followers= signal<NeumberOfFollowers | number>(0);
  number_of_following= signal<NumberOfFollowing | number>(0);
  popUpFollowers:boolean=false
  popUpFollowing:boolean=false
  userId!:string | null 
  ngOnInit(): void {
  
    this.get_my_informations()
    this.get_number_of_followers()
    this.get_number_of_following()
  }
  
  openPopUp(){
    this.popUpFollowers=true
    this.popUpFollowing=false
  }
  openPopUpFollowing(){
    this.popUpFollowing=true
    this.popUpFollowers=false
  }
  
  get_my_informations(){
     const token = localStorage.getItem("access_token")
     this.userId=this.route.snapshot.paramMap.get('id')
     if (token != null  && this.user!=undefined){
       this.userService.getInformation(this.userId!,token).subscribe(res=>{
           this.user.set(res)
          console.log(this.user)
       })  
    }
    }
  /*get_number_of_followers(){
    const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const id = decoded.sub
       this.userService.getNumberofFollowers(id,token).subscribe(res=>{
          this.number_of_followers.set(res)
          console.log(this.number_of_followers)
       })

     
}
  }*/

    get_number_of_followers(){
    const token = localStorage.getItem("access_token")
     if (token != null ){
      this.userId=this.route.snapshot.paramMap.get('id')
       this.userService.getNumberofFollowers(this.userId!,token).subscribe(res=>{
          this.number_of_followers.set(res)
          console.log(this.number_of_followers)
       })

     
}
  }

    get_number_of_following(){
   const token = localStorage.getItem("access_token")
     if (token != null ){
     
      this.userId=this.route.snapshot.paramMap.get('id')
       this.userService.getNumberofFollowing(this.userId!,token).subscribe(res=>{
          this.number_of_following.set(res)
          console.log(this.number_of_following)
       })

     
}
  }
}
