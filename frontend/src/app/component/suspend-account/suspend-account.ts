import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../service/user';


@Component({
  selector: 'app-suspend-account',
  imports: [CommonModule,FormsModule],
  templateUrl: './suspend-account.html',
  styleUrl: './suspend-account.css',
})
export class SuspendAccount {

  reason=''
  @Input() user_id!:string | null
  @Output() popUpClose = new EventEmitter
  constructor(private userService:User){

  }
  
  suspendAccount(){
     const token = localStorage.getItem("access_token")

    if (token != null ){
          this.userService.suspendAccount(this.user_id!,this.reason,token).subscribe(res=>{
              console.log(res)
              this.popUpClose.emit()
          })

          
    }

  }
  closePopUp(){
    this.popUpClose.emit()
  }

}


