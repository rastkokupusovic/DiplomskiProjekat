import { Component, OnInit, signal,Input, Output, EventEmitter } from '@angular/core';
import { User } from '../../service/user';
import { DoesFollow, FollowersList, FollowingList } from '../../models/user';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ListOfFollowing } from '../list-of-following/list-of-following';


@Component({
  selector: 'app-list-of-followers',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './list-of-followers.html',
  styleUrl: './list-of-followers.css',
})
export class ListOfFollowers implements OnInit{
   
  userId!:string | null 
  list_of_followings=signal<FollowingList[]>([])
  constructor(private userService:User,private route:ActivatedRoute,private router:Router){
      
  }
  @Output() closePopUp =new EventEmitter()
  profile:boolean=true
  doesFolow=signal<DoesFollow | null>(null)
  @Output() addFollowing=new EventEmitter()
  
  list_of_followers=signal<FollowersList[]>([])
  model:boolean=false
  ngOnInit(): void {
    this.model=true
    this.getAllFollowers()
    this.getAllFollowings()
    
    
  }

  getAllFollowers(){
      const token = localStorage.getItem("access_token")
        if (token != null ){

          this.userId=this.route.snapshot.paramMap.get('id')
          this.userService.getFollowersByUser(this.userId!,token).subscribe(res=>{
            this.list_of_followers.set(res)
            console.log(res)
            console.log(this.list_of_followers)
          })
 
          }
  }
  goToProfile(id:string){
       this.router.navigate([`/profile/${id}`])
        this.model=false
        this.closePopUp.emit()
  }
  popUpClose(){
        this.model=false
        this.closePopUp.emit()
  
  }
  getAllFollowings(){
      const token = localStorage.getItem("access_token")
        if (token != null ){
           
          this.userService.doesUserFollow(token).subscribe(res=>{
            this.list_of_followings.set(res)
          
            console.log("pratim",this.list_of_followings())
          })
 
          }

}
    doesLoggedUserFollow(user:FollowersList){
                for (let res of this.list_of_followings()){
                     if (user.username==res.username){
                    console.log(this.list_of_followings)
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
             this.addFollowing.emit()
            this.getAllFollowers()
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
            this.addFollowing.emit()
            this.getAllFollowers()
            this.getAllFollowings()
           
            return console.log(res)
      

           })
        }
                  
        }
        
}