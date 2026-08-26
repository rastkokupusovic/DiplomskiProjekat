import { Component, OnInit } from '@angular/core';
import { AllUsers } from '../all-users/all-users';
import { Dashboards } from '../dashboards/dashboards';
import { CommonModule } from '@angular/common';
import { BooksForAdmin } from '../books-for-admin/books-for-admin';
import { ReportPost } from '../report-post/report-post';
import { AllReports } from '../all-reports/all-reports';

@Component({
  selector: 'app-admin-panel',
  imports: [AllUsers,Dashboards,CommonModule,BooksForAdmin,AllReports],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css',
})
export class AdminPanel implements OnInit{
  dashboardModel:boolean=true
  usersModel:boolean=false
  booksModel:boolean=false
  reportModel:boolean=false
  ngOnInit(): void {
    
  }
  
  goToDashboard(){
    if (this.dashboardModel==false){
      this.dashboardModel=true
      this.usersModel=false
      this.booksModel=false
      this.reportModel=false

    }
  }
  goToUsersModel(){
    if(this.usersModel==false){
      console.log('radii')
      this.usersModel=true
      this.dashboardModel=false
      this.booksModel=false
      this.reportModel==false
    }

  }
  goToBooksModel(){
    if (this.booksModel==false){
        this.booksModel=true
        this.usersModel=false
        this.dashboardModel=false
        this.reportModel=false
    }
  }
  goToReports(){
    if(this.reportModel==false){
      this.reportModel=true
      this.booksModel=false
        this.usersModel=false
        this.dashboardModel=false
    }

  }
}
