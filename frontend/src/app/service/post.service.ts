import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NumberofCommenets } from '../models/post';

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

}

