import { Component, EventEmitter, Input, input, OnInit, Output, signal } from '@angular/core';
import { PostService } from '../../service/post.service';
import { LikeList } from '../../models/post';
import { Router } from '@angular/router';
import { User } from '../../service/user';
import { FollowersList, FollowingList } from '../../models/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-of-likes',
  imports: [CommonModule],
  templateUrl: './list-of-likes.html',
  styleUrl: './list-of-likes.css',
})
export class ListOfLikes  implements OnInit{
  @Input() postId!:string
  listLikes=signal<LikeList[]>([])
  @Output() closePopUp =new EventEmitter()
  @Output() addFollowing=new EventEmitter()
  model:boolean=false
  list_of_followings_for_logged=signal<FollowingList[]>([])
  constructor(private postService:PostService,private router:Router,private userService:User){

  }
  ngOnInit(): void {
    this.model=true
    this.getListOfLikes()
    this.getAllFollowingsForLogged()
  }
  
  getListOfLikes(){
     const token = localStorage.getItem("access_token")

        if (token != null ){
    this.postService.getListOfLikes(this.postId,token).subscribe(res=>{
          this.listLikes.set(res)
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
                 
                  this.addFollowing.emit()
                  return console.log(res)
            
      
                 })
              }
              }
}
