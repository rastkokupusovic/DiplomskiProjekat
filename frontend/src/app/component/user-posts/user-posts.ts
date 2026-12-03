import { Component, OnInit, signal } from '@angular/core';
import { LikedModel, PostModel } from '../../models/user';
import { User } from '../../service/user';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CurrentPost } from '../../models/post';
import { CreateComment } from '../create-comment/create-comment';
import { EditPost } from '../edit-post/edit-post';
import { Comments } from '../comments/comments';
import { ListOfLikes } from '../list-of-likes/list-of-likes';

@Component({
  selector: 'app-user-posts',
  imports: [CommonModule,CreateComment,EditPost,Comments,ListOfLikes],
  templateUrl: './user-posts.html',
  styleUrl: './user-posts.css',
})
export class UserPosts implements OnInit{
  constructor(private userService:User,private route:ActivatedRoute){

  }
  ngOnInit(): void {
    this.getAllPosts()
    
  }
  modelLikes:boolean=false
  
  post_id!:string | null
  
  userId!:string | null
  listPosts=signal<PostModel[] | null>(null)
  isLike!:LikedModel | null
  createCommentModel:boolean=false
  moreModelDots:boolean=false
  modelEdit:boolean = false
  show_comments=false
  current_post!:string | null;
  current_post2!:CurrentPost | null
  current_post3!:string | null
  current_post4!:string | null
  current_post5!:string | null
  current_post6!:string | null
   confirmation=signal<boolean>(false)
  getAllPosts(){

     const token = localStorage.getItem("access_token")

     if (token != null ){
             this.userId=this.route.snapshot.paramMap.get('id')   
            this.userService.getPostsByUser(this.userId!,token).subscribe(res=>{
                        this.listPosts.set(res)
                        console.log(res)
                        console.log(this.listPosts())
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
 
   likePost(id:string | null){
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.likePost(id!,token).subscribe(res=>{
                        this.listPosts.set(res)
                        console.log(res)
                        this.getAllPosts()
            })

        
        }
   
  
      }
    unlikePost(id:string | null){
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.unlikePost(id!,token).subscribe(res=>{

                        this.getAllPosts()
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
 deletePost(post_id:string){
       console.log('reaguje')
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.deletePost(post_id,token).subscribe(res=>{
                        console.log(res)
                        console.log('birisisisisi')
                        
            })
          this.userService.getPostsByFollowing(token).subscribe(res=>{
          this.listPosts.set(res)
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
  }

