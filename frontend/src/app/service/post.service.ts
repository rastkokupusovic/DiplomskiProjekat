import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EditPostModel, NumberofCommenets } from '../models/post';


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

}

