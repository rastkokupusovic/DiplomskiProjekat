import { CommonModule } from '@angular/common';
import { Component, OnInit, signal,Input, output, Output, EventEmitter } from '@angular/core';
import { User } from '../../service/user';
import { PostModel } from '../../models/user';
import { Comments } from '../comments/comments';
import { CurrentPost, NumberofCommenets } from '../../models/post';
import { PostService } from '../../service/post.service';
import { Subscribable } from 'rxjs';
import { Router } from '@angular/router';
import { CreateComment } from '../create-comment/create-comment';

@Component({
  selector: 'app-post-of-following',
  imports: [CommonModule,Comments,CreateComment],
  templateUrl: './post-of-following.html',
  styleUrl: './post-of-following.css',
})
export class PostOfFollowing implements OnInit{
  constructor(private userService:User,private postService:PostService,private router:Router){

  }
 
  number_of_comments=signal<NumberofCommenets | null>(null)
  ngOnInit(): void {
    this.getPosts()
      
    }
  list_posts=signal<PostModel[] | null >(null)
  show_comments=false
  current_post!:string | null;
  current_post2!:CurrentPost | null
  current_post3!:string | null
   createCommentModel:boolean=false
  
  getPosts(){
          const token = localStorage.getItem("access_token")

     if (token != null ){

        this.userService.getPostsByFollowing(token).subscribe(res=>{
          this.list_posts.set(res)
          console.log(res)
        })
   }   
  }
   likePost(id:string | null){
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.likePost(id!,token).subscribe(res=>{
                        this.list_posts.set(res)
                        console.log(res)
                        this.getPosts()
            })

        
        }
   
  
      }
    unlikePost(id:string | null){
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.unlikePost(id!,token).subscribe(res=>{

                        this.getPosts()
            })

        
        }
   
  
      }
  
     
  
  getCommentsByPost(postId:string | null){
    this.current_post=postId
    if(this.show_comments==false){
      this.show_comments=true
    }
    else{
      this.show_comments=false
    }
    console.log(postId)
  }
  goToProfile(id:string){
       this.router.navigate([`/profile/${id}`])    
  }
   createModelComment(postId:string | null){
         this.current_post3=postId
      if (this.createCommentModel===false){
            this.createCommentModel=true
      }

  }
  
}

