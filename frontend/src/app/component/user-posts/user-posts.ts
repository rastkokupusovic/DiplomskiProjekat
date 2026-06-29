import { Component, OnInit, signal } from '@angular/core';
import { LikedModel, PostModel } from '../../models/user';
import { User } from '../../service/user';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-posts',
  imports: [CommonModule],
  templateUrl: './user-posts.html',
  styleUrl: './user-posts.css',
})
export class UserPosts implements OnInit{
  constructor(private userService:User,private route:ActivatedRoute){

  }
  ngOnInit(): void {
    this.getAllPosts()
    
  }
  userId!:string | null
  listPosts=signal<PostModel[] | null>(null)
  isLike!:LikedModel | null
  getAllPosts(){

     const token = localStorage.getItem("access_token")

     if (token != null ){
             this.userId=this.route.snapshot.paramMap.get('id')   
            this.userService.getPostsByUser(this.userId!,token).subscribe(res=>{
                        this.listPosts.set(res)
                        console.log(res)
            })

        
        }
  }
  likePost(id:string | null){
    const token = localStorage.getItem("access_token")

     if (token != null ){
            this.userService.likePost(id!,token).subscribe(res=>{
                        this.listPosts.set(res)
                        console.log(res)
                        this.getAllPosts()
            })

        
        }
   
  }
  isLiked(id:string){
    const token = localStorage.getItem("access_token")

     if (token != null ){
            this.userService.liked(id!,token).subscribe(res=>{
                        this.isLike=res
                        console.log(res)
                      
            })

        
        }
  }
 
  }

