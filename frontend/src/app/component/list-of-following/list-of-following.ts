import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../service/user';
import { FollowersList, FollowingList } from '../../models/user';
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
  @Output() addFollowing=new EventEmitter()
  profile:boolean=true
  list_of_followings=signal<FollowingList[]>([])
   list_of_followings_for_logged=signal<FollowingList[]>([])
  model:boolean=false
  ngOnInit(): void {
    this.model=true
    this.getAllFollowings()
    this.getAllFollowingsForLogged()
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
        this.model=false
        this.closePopUp.emit()
  }
  popUpCloseFollowings(){
        this.model=false
        this.closePopUp.emit()
  
  }
    getAllFollowingsForLogged(){
          const token = localStorage.getItem("access_token")
            if (token != null ){
               
              this.userService.doesUserFollow(token).subscribe(res=>{
                this.list_of_followings_for_logged.set(res)
              
                console.log("pratim",this.list_of_followings_for_logged())
              })
     
              }
    
    }
        doesLoggedUserFollow(user:FollowersList){
                    for (let res of this.list_of_followings_for_logged()){
                         if (user.username==res.username){
                        console.log(this.list_of_followings_for_logged())  
                        return true
                    }
                    }
                    
                    return false
          
            }
      startFollowing(userId:string){
             const token = localStorage.getItem("access_token")
            if (token != null ){
               this.userService.startFollowing(userId,token).subscribe(res=>{
                console.log(userId)
          
                this.getAllFollowingsForLogged()
                        this.addFollowing.emit()
                this.getAllFollowings()
        
                return console.log(res)
                
           
    
               })
            }
            }
         stopFollowing(userId:string){
             const token = localStorage.getItem("access_token")
            if (token != null ){
               this.userService.stopFollowing(userId,token).subscribe(res=>{
                console.log(userId)  
               
                this.getAllFollowingsForLogged()
                this.getAllFollowings()
                this.addFollowing.emit()
                return console.log(res)
          
    
               })
            }
            }

}
