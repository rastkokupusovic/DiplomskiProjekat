import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { UserModel } from '../../models/user';
import { ChangePassword } from '../change-password/change-password';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EditDetails } from '../edit-details/edit-details';
import { DeactivationAccount } from '../deactivation-account/deactivation-account';


@Component({
  selector: 'app-settings',
  
  imports: [CommonModule,ChangePassword,EditDetails,DeactivationAccount],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
    constructor(private userService:User){

    }
    user=signal<UserModel|null>(null)
    changePasswordModel:boolean=false
    editProfileModel:boolean=false
    deactivationAccountModel:boolean=false
    ngOnInit(): void {
        this.getMyInformation()
    }
    getMyInformation(){
      const token = localStorage.getItem("access_token")
     if (token != null ){
      const decoded = this.userService.getDecodedAccessToken(token)
      const id = decoded.sub
       this.userService.getInformation(id,token).subscribe(res=>{
          this.user.set(res)
          console.log(this.user)
       })

     
}
  }
  changePasswordButton(){
     console.log("radidii")
    this.changePasswordModel=true
    this.deactivationAccountModel=false
    this.editProfileModel=false
    console.log("radidii")
  }
  editDetailsModel(){
  console.log("radidii")
  this.editProfileModel=true
  this.changePasswordModel=false
  this.deactivationAccountModel=false
}
 deactivationModel(){
  console.log("radidii")
  this.editProfileModel=false
  this.changePasswordModel=false
  this.deactivationAccountModel=true
}  
  }
