import { CanActivate, Router } from '@angular/router';

import { Injectable } from '@angular/core';
import { User } from '../service/user';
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

}