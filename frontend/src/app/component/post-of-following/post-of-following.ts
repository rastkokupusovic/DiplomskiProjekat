import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { PostModel } from '../../models/user';

@Component({
  selector: 'app-post-of-following',
  imports: [CommonModule],
  templateUrl: './post-of-following.html',
  styleUrl: './post-of-following.css',
})
export class PostOfFollowing implements OnInit{
  constructor(private userService:User){

  }
  ngOnInit(): void {
    this.getPosts()
      
    }
  list_posts=signal<PostModel[] | null >(null)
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

     if (token != null ){
            this.userService.likePost(id!,token).subscribe(res=>{
                        this.list_posts.set(res)
                        console.log(res)
                        this.getPosts()
            })

        
        }
   
  }
}
