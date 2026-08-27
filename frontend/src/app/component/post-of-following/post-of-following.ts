import { CommonModule } from '@angular/common';
import { Component, OnInit, signal,Input, output, Output, EventEmitter } from '@angular/core';
import { User } from '../../service/user';
import { PostModel } from '../../models/user';
import { Comments } from '../comments/comments';
import { CurrentPost, NumberofCommenets } from '../../models/post';
import { PostService } from '../../service/post.service';

import { Router } from '@angular/router';
import { CreateComment } from '../create-comment/create-comment';
import { EditDetails } from '../edit-details/edit-details';
import { EditPost } from '../edit-post/edit-post';
import { ListOfLikes } from '../list-of-likes/list-of-likes';
import { ReportPost } from '../report-post/report-post';
import { ReportComment } from '../report-comment/report-comment';

@Component({
  selector: 'app-post-of-following',
  imports: [CommonModule,Comments,CreateComment,EditPost,ListOfLikes,ReportPost,ReportComment],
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
  list_posts=signal<PostModel[] | [] >([])
  show_comments=false
  current_post!:string | null;
  current_post2!:CurrentPost | null
  current_post3!:string | null
  current_post4!:string | null
  current_post5!:string | null
  current_post_report!:string | null
  createCommentModel:boolean=false
  moreModelDots:boolean=false
  modelEdit:boolean = false
  modelLikes:boolean=false
  current_post6!:string | null
  confirmation=signal<boolean>(false)
  repModel:boolean=false
  @Output() addComment=EventEmitter
  @Output() post_id!: string | null
  getPosts(){
          const token = localStorage.getItem("access_token")

     if (token != null ){

        this.userService.getPostsByFollowing(token).subscribe(res=>{
          this.list_posts.set(res)
          console.log(res)
        })
   }   
  }
 
  addPostList(post:PostModel){
    this.list_posts.update(currentList=>[post,...currentList])
  }
   likePost(id:string | null){
    console.log('vise postova')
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

  moreModel(postId:string | null){
    this.current_post4=postId
    if (this.moreModelDots===false){
      this.moreModelDots=true
    }else{
      this.moreModelDots=false
    }
  }
      isMyPost(userId:string){
      const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)

      const id = decoded.sub
      if (id==userId){
        return true
      }
      
     }
      return false 
    }
  deletePost(post_id:string){
       console.log('reaguje')
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.deletePost(post_id,token).subscribe(res=>{
                        console.log(res)
                        console.log('birisisisisi')
                        
            })
          this.userService.getPostsByFollowing(token).subscribe(res=>{
          this.list_posts.set(res)
          console.log(res)
          console.log('reaguje')
        })

          }
   
  
      }
      modelForEditPost(post_id:string){
       
            this.post_id = post_id
            if(this.modelEdit==false){
              this.modelEdit=true
            }else{
              this.modelEdit=false
            }
          }

      confirmationModel(post_id:string){
        this.current_post5 = post_id
        if (this.confirmation()==false){
          this.confirmation.set(true)
        }
      }
      showModelLikes(post_id:string){
        this.current_post6=post_id
        if(this.modelLikes==false){
          this.modelLikes=true
        }
      }
      reportModel(user_id:string){
        this.current_post_report=user_id
        if(this.repModel==false){
          this.repModel=true
        }else{
          this.repModel=false
        }
        
      }
      
  }


