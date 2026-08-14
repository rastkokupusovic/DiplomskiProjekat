import { Component, OnInit } from '@angular/core';
import { User } from '../../service/user';
import {jwtDecode} from 'jwt-decode';
import { PostOfFollowing } from '../post-of-following/post-of-following';
import { CreatePost } from '../create-post/create-post';
import { CommonModule } from '@angular/common';
import { Mutuals } from '../mutuals/mutuals';
import { TopReader } from '../top-reader/top-reader';
import { PopularBooks } from '../popular-books/popular-books';

@Component({
  selector: 'app-feed',
  imports: [PostOfFollowing,CreatePost,CommonModule,Mutuals,TopReader,PopularBooks],
  templateUrl: './feed.html',
  styleUrl: './feed.css',
})
export class Feed  implements OnInit{
  constructor(private userService:User){

  }
 
  ngOnInit(): void {
     this.get_my_informations()
  }
  
  
  createPostModel:boolean=false
   get_my_informations(){
     const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const id = decoded.sub
       this.userService.getInformation(id,token).subscribe(res=>{
          let user = res
          console.log(user)
       })  
    }
    }

    createModelPost(){
      if (this.createPostModel===false){
            this.createPostModel=true
      }else{
        this.createPostModel=false
      }

  } 
}


