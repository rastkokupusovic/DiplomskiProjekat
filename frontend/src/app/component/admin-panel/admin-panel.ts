import { Component, OnInit } from '@angular/core';
import { AllUsers } from '../all-users/all-users';
import { Dashboards } from '../dashboards/dashboards';
import { CommonModule } from '@angular/common';
import { BooksForAdmin } from '../books-for-admin/books-for-admin';

@Component({
  selector: 'app-admin-panel',
  imports: [AllUsers,Dashboards,CommonModule,BooksForAdmin],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css',
})
export class AdminPanel implements OnInit{
  dashboardModel:boolean=true
  usersModel:boolean=false
  booksModel:boolean=false
  ngOnInit(): void {
    
  }
  
  goToDashboard(){
    if (this.dashboardModel==false){
      this.dashboardModel=true
      this.usersModel=false
      this.booksModel=false

    }
  }
  goToUsersModel(){
    if(this.usersModel==false){
      console.log('radii')
      this.usersModel=true
      this.dashboardModel=false
      this.booksModel=false
    }

  }
  goToBooksModel(){
    if (this.booksModel==false){
        this.booksModel=true
        this.usersModel=false
        this.dashboardModel=false
    }
  }
}
