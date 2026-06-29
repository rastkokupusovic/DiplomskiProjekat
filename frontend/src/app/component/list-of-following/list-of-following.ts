import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../service/user';
import { FollowingList } from '../../models/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-of-following',
  imports: [CommonModule],
  templateUrl: './list-of-following.html',
  styleUrl: './list-of-following.css',
})
export class ListOfFollowing implements OnInit{

    userId!:string | null 
  constructor(private userService:User,private route:ActivatedRoute,private router:Router){
      
  }
  @Output() closePopUp =new EventEmitter()
  profile:boolean=true
  list_of_followings=signal<FollowingList[]>([])
  model:boolean=false
  ngOnInit(): void {
    this.model=true
    this.getAllFollowings()
    
  }

  getAllFollowings(){
      const token = localStorage.getItem("access_token")
        if (token != null ){

          this.userId=this.route.snapshot.paramMap.get('id')
          this.userService.getFollowingsByUser(this.userId!,token).subscribe(res=>{
            this.list_of_followings.set(res)
            console.log(res)
            console.log(this.list_of_followings)
          })
 
          }
  }

  

  goToProfile(id:string){
       this.router.navigate([`/profile/${id}`])    
  }
  popUpCloseFollowings(){
        this.model=false
        this.closePopUp.emit()
  
  }
  

}
