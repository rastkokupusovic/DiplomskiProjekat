import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { User } from '../../service/user';
import { PostService } from '../../service/post.service';
import { LikedModel, PostModel } from '../../models/user';
import { CurrentPost } from '../../models/post';
import { CommonModule } from '@angular/common';
import { CreateComment } from '../create-comment/create-comment';
import { Comments } from '../comments/comments';
import { EditDetails } from '../edit-details/edit-details';
import { EditPost } from '../edit-post/edit-post';
import { ListOfLikes } from '../list-of-likes/list-of-likes';
import { routes } from '../../app.routes';
import { ActivatedRoute } from '@angular/router';
import { consumerPollProducersForChange } from '@angular/core/primitives/signals';
@Component({
  selector: 'app-post',
  imports: [CommonModule,CreateComment,Comments,EditPost,ListOfLikes],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post implements OnInit{
  constructor(private postService:PostService,private userService:User,private route:ActivatedRoute){

  }
  @Input() post_id!:string | null
  post = signal<PostModel | null>(null)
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
      modelLikes:boolean=false
  @Output() popUpClose=new EventEmitter()
  confirmation=signal<boolean>(false)
  ngOnInit(): void {
     this.getPostById()
  }

  getPostById(){
     const token = localStorage.getItem("access_token")

     if (token != null ){
    this.postService.getPostById(this.post_id!,token).subscribe(res=>{
        this.post.set(res)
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
 
   likePost(id:string){
    const token = localStorage.getItem("access_token")
    console.log('post jedan')
     if (token != null){
            this.userService.likePost(id!,token).subscribe(res=>{
                       
                        console.log(res)
                        this.getPostById()
            })
        }
      }
    unlikePost(id:string){
    const token = localStorage.getItem("access_token")

     if (token != null){
            this.userService.unlikePost(id!,token).subscribe(res=>{

                        this.getPostById()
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

      closePopUp(){
        this.popUpClose.emit()
      }

    }
            
            

