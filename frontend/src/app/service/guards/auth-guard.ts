import { CanActivate, Router } from '@angular/router';

import { Injectable } from '@angular/core';
import { User } from '../user';
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private userService:User,
    private router: Router
  ) {}

  canActivate() {
    if (this.userService.isLogged()) {
      return true
    }

    this.router.navigate(['/login']);
    return false
  }
  AdminOnly(){
    const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const role = decoded.role
      if (role=='admin'){
        return true
      }

    }
    this.router.navigate(['/login']);
    return false;
  }
}