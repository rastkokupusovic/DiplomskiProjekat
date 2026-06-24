import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserLogin,UserModel } from '../models/user';
import { Observable } from 'rxjs';
import {jwtDecode} from 'jwt-decode';
@Injectable({
  providedIn: 'root',
})
export class User {
  constructor(private http:HttpClient){

  }
  apiLogin:string ="http://127.0.0.1:8080/users/login"
  apiUser:string="http://127.0.0.1:8080/users"
  login(userLogin:UserLogin):Observable<any>{

       
        return this.http.post(this.apiLogin,userLogin)
    }
 
   getDecodedAccessToken(token:any): any {
      return jwtDecode(token)
    }
  getInformation(userId:string,token: string){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.apiUser+`/get_user?user_id=${userId}`,{headers})
  }
  

}
