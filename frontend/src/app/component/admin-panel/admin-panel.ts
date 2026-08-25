import { Component, OnInit } from '@angular/core';
import { AllUsers } from '../all-users/all-users';
import { Dashboards } from '../dashboards/dashboards';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-panel',
  imports: [AllUsers,Dashboards,CommonModule],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css',
})
export class AdminPanel implements OnInit{
  dashboardModel:boolean=true
  usersModel:boolean=false
  ngOnInit(): void {
    
  }

  goToDashboard(){
    if (this.dashboardModel==false){
      this.dashboardModel=true
      this.usersModel=false

    }
  }
  goToUsersModel(){
    if(this.usersModel==false){
      console.log('radii')
      this.usersModel=true
      this.dashboardModel=false
    }

  }
}
