import { CanActivate, Router } from '@angular/router';

import { Injectable } from '@angular/core';
import { User } from '../service/user';
@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  constructor(
    private userService:User,
    private router: Router
  ) {}

  canActivate() {
    const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const role = decoded.role
      if (role=='admin'){
        return true
      }else{
        this.router.navigate(['/feed'])
        return false;
        
      }

    }
    this.router.navigate(['/login']);
    return false;
  }

}