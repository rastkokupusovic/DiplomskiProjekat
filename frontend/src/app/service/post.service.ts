import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { deletePost, EditPostModel, LikeList, NumberofCommenets, NumberofDeletedPosts, NumberofPosts } from '../models/post';
import { PostModel } from '../models/user';
import { CommentModel, DeleteComment, NumberOfCommenets, NumberOfDeletedComments } from '../models/comment';


@Injectable({
  providedIn: 'root',
})
export class PostService {
    constructor (private http:HttpClient){

    }
      apiPost:string="http://127.0.0.1:8080/posts"
      apiComments:string="http://127.0.0.1:8080/comments"

      getCountOfComments(postId:string,token:string){
            const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
          return  this.http.get<NumberofCommenets>(this.apiPost+`/count_comments_of_posts?post_id=${postId}`,{headers})
      }
      getInformationById(post_id:string,token:string){
          const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
          return this.http.get<EditPostModel>(this.apiPost+`/get_post_by_id?post_id=${post_id}`,{headers})
      }
      getListOfLikes(post_id:string,token:string){
         const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
          return this.http.get<LikeList[]>(this.apiPost+`/get_list_of_likes_by_post?post_id=${post_id}`,{headers})
      }
      getPostById(post_id:string,token:string){
           const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });

           return this.http.get<PostModel>(this.apiPost+`/get_post_by_id_notifications?post_id=${post_id}`,{headers})
      }
      getNumberOfPosts(token:string){
            const headers = new HttpHeaders({
          Authorization: `Bearer ${token}`
        });
        return this.http.get<NumberofPosts>(this.apiPost+`/get_number_of_posts`,{headers})
        }
      getNumberOfComments(token:string){
            const headers = new HttpHeaders({
          Authorization: `Bearer ${token}`
        });
        return this.http.get<NumberOfCommenets>(this.apiComments+`/number_of_comments`,{headers})
        }

         getCommentById(comment_id:string,token:string){
           const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });

           return this.http.get<CommentModel>(this.apiComments+`/getCommentById?comment_id=${comment_id}`,{headers})
      }

      deletePost(postId:string,reason:string,token:string){
           const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
           return this.http.post<deletePost>(this.apiPost+`/deletePostByAdmin?postId=${postId}&reason=${reason}`,{},{headers})
      }

          getPostByyId(post_id:string,token:string){
           const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });

           return this.http.get<PostModel>(this.apiPost+`/get_post_by_id?post_id=${post_id}`,{headers})
      }

       deleteComment(comment_id:string,reason:string,token:string){
           const headers = new HttpHeaders({
          'Authorization':`Bearer ${token}`
           });
           return this.http.post<DeleteComment>(this.apiComments+`/deleteCommentByAdmin?comment_id=${comment_id}&reason=${reason}`,{},{headers})
      }

    
        getNumberOfDeletedPosts(token:string){
            const headers = new HttpHeaders({
          Authorization: `Bearer ${token}`
        });
        return this.http.get<NumberofDeletedPosts>(this.apiPost+`/get_number_of_deleted_posts`,{headers})
        }
  
        getNumberOfDeletedComments(token:string){
            const headers = new HttpHeaders({
          Authorization: `Bearer ${token}`
        });
        return this.http.get<NumberOfDeletedComments>(this.apiComments+`/number_of_deleted_comments`,{headers})
        }
      }


