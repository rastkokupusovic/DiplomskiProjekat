import { Component, OnInit,signal,Input, Output, EventEmitter } from '@angular/core';
import { User } from '../service/user';
import { CommonModule } from '@angular/common';
import { DoesFollow, FollowingList, NeumberOfFollowers, NumberOfFollowing, UserActive, UserModel } from '../models/user';
import { ActivatedRoute, Router } from '@angular/router';
import { ListOfFollowers } from '../component/list-of-followers/list-of-followers';
import { ListOfFollowing } from '../component/list-of-following/list-of-following';
import { UserPosts } from '../component/user-posts/user-posts';
import { ReviewsByUser } from '../component/reviews-by-user/reviews-by-user';
import { Statistic } from '../component/statistic/statistic';
import { FormsModule } from '@angular/forms';
import { SuspendAccount } from '../component/suspend-account/suspend-account';

@Component({
  selector: 'app-profile',
  standalone:true,
  imports: [CommonModule,ListOfFollowers,ListOfFollowing,UserPosts,ReviewsByUser,Statistic,FormsModule,SuspendAccount],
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
  showPostsByUser:boolean=false
  showReviewsByUser:boolean=false
  showStatisticByUser:boolean=false
  changePhoto:boolean=false
  modalForSuspension:boolean=false
  following_user=signal<DoesFollow | null>(null)
  file!:File
  is_active=signal<UserActive | null>(null)
  userId!:string | null 
  ngOnInit(): void {

  this.route.paramMap.subscribe(params=>{

    this.userId = params.get('id');

    if (this.userId) {
      this.get_my_informations();
      this.get_number_of_followers();
      this.get_number_of_following();
      this.getFollowingUser();
      this.isUserActiv();
    }

  });
}
  
  openPopUp(){
    this.popUpFollowers=true
    this.popUpFollowing=false
    this.showPostsByUser=false
    this.showReviewsByUser=false
      this.showStatisticByUser=false
  }
  openPopUpFollowing(){
    this.popUpFollowing=true
    this.popUpFollowers=false
    this.showPostsByUser=false
    this.showReviewsByUser=false
      this.showStatisticByUser=false
  }
  showPosts(){
    if(this.showPostsByUser==false){
      this.showPostsByUser=true
      this.popUpFollowers=false
      this.popUpFollowing=false
      this.showReviewsByUser=false
        this.showStatisticByUser=false
    }
    else{
      this.showPostsByUser=false
      
    }
  }
  showReviews(){
    if(this.showReviewsByUser==false){
      this.showReviewsByUser=true
      this.popUpFollowers=false
      this.popUpFollowing=false
      this.showPostsByUser=false
        this.showStatisticByUser=false
    }
    else{
      this.showReviewsByUser=false

    }
  }
     showStatistic(){
    if(this.showStatisticByUser==false){
      this.showReviewsByUser=false
      this.popUpFollowers=false
      this.popUpFollowing=false
      this.showPostsByUser=false
      this.showStatisticByUser=true
      console.log("statistika")
      console.log(this.showStatisticByUser);
    }
    else{
      this.showStatisticByUser=false

    }
  }
  get_my_informations(){
    
    const token = localStorage.getItem("access_token")
   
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
    loggedUser(){
      const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
 
      const id = decoded.sub
      if (id==this.userId){
        return true
      }
      
     }
      return false 
    }
      loggedUserRole(){
      const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
 
      const role = decoded.role
      if (role=='admin'){
        return true
      }
      
     }
      return false 
    }
    get_number_of_followers(){
    const token = localStorage.getItem("access_token")
     if (token != null ){
  
       this.userService.getNumberofFollowers(this.userId!,token).subscribe(res=>{
          this.number_of_followers.set(res)
          console.log(this.number_of_followers)
       })

     
}
  }

    get_number_of_following(){
   const token = localStorage.getItem("access_token")
     if (token != null ){
 
       this.userService.getNumberofFollowing(this.userId!,token).subscribe(res=>{
          this.number_of_following.set(res)
          console.log(this.number_of_following)
       })

     
}
  }
  getFollowingUser(){
      const token = localStorage.getItem("access_token")
        if (token != null ){
     
            console.log(this.userId) 
            this.userService.doesUserFollowthisUser(this.userId!,token).subscribe(res=>{
            this.following_user.set(res)
            this.get_number_of_followers()
            this.get_number_of_following()
            console.log("pratim",this.following_user())
            
          })
 
          }

}
   startFollowing(){
         const token = localStorage.getItem("access_token")
        if (token != null ){
           
           this.userService.startFollowing(this.userId!,token).subscribe(res=>{
            console.log(this.userId!)
            this.getFollowingUser()
            this.get_my_informations()
            this.get_number_of_followers()
            this.get_number_of_following()
            return console.log(res)
            

           })
        }
        }
     stopFollowing(){
         const token = localStorage.getItem("access_token")
        if (token != null ){
          
           this.userService.stopFollowing(this.userId!,token).subscribe(res=>{
            console.log(this.userId)
            console.log("reagujeeeeeeeee")
            this.get_my_informations()
            this.getFollowingUser()
            return console.log(res)
      

           })
        }
        }
        isUserActiv(){
          
          this.userService.isUserActive(this.userId!).subscribe(res=>{
                this.is_active.set(res)
                console.log(this.is_active)
                
          })
        }
        goToSettings(){
            this.router.navigate([`/settings`]) 
        }
  
    onFileSelected(event:Event){
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length>0){
      this.file=input.files[0]
      }

    }
  
  
  
        uploadPhoto(){
    const token = localStorage.getItem("access_token")
     if (token != null ){
     
        this.userService.uploadPhoto(this.file,token).subscribe(res=>{
          console.log(res)
        this.get_my_informations()
        })
     }
      }

    changePhotoModel(){
      if (this.changePhoto==false){
          this.changePhoto=true
      }
    }
    xChangePhotoModel(){
      if(this.changePhoto==true){
        this.changePhoto=false
      }
    }
    openModalForSuspension(){
      
      if(this.modalForSuspension==false){
        this.modalForSuspension=true
        
      }
    }
}
