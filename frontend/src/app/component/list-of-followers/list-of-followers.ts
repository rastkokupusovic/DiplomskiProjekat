import { Component, OnInit, signal,Input, Output, EventEmitter } from '@angular/core';
import { User } from '../../service/user';
import { FollowersList } from '../../models/user';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-list-of-followers',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './list-of-followers.html',
  styleUrl: './list-of-followers.css',
})
export class ListOfFollowers implements OnInit{
   
  userId!:string | null 
  constructor(private userService:User,private route:ActivatedRoute,private router:Router){
      
  }
  @Output() closePopUp =new EventEmitter()
  profile:boolean=true
  
  list_of_followers=signal<FollowersList[]>([])
  model:boolean=false
  ngOnInit(): void {
    this.model=true
    this.getAllFollowers()
    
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
  }
  popUpClose(){
        this.model=false
        this.closePopUp.emit()
  
  }
  
}
