import { Component, OnInit, signal } from '@angular/core';
import { PostModel } from '../../models/user';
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
    this.userId
  }
  userId!:string | null
  listPosts=signal<PostModel[] | null>(null)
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
}
