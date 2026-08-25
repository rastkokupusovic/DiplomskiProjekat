import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EditPostModel, LikeList, NumberofCommenets } from '../models/post';
import { PostModel } from '../models/user';


@Injectable({
  providedIn: 'root',
})
export class PostService {
    constructor (private http:HttpClient){

    }
      apiPost:string="http://127.0.0.1:8080/posts"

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
      }


