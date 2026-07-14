import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { UserModel, UserModelEdit,Role } from '../../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-details',
  imports: [FormsModule],
  templateUrl: './edit-details.html',
  styleUrl: './edit-details.css',
})
export class EditDetails implements OnInit {
  
  constructor(private userService:User){

  }
  user = signal<UserModelEdit>({
  first_name:'',
  last_name: '',
  username:'',
  gmail:'',
  birth_date:'',
  role:Role.ADMIN | Role.USER,
  photo:'',
  bio:''

});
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
  editInformation(){
  
      const token = localStorage.getItem("access_token")
        console.log("radii")
        if (token != null ){
            const u=this.user()
            this.userService.editDetails(u.first_name,u.last_name,u.username,u.gmail,u.birth_date,u.photo,u.bio,token).subscribe(res=>{
              console.log(res)
            })

        
        }
  

  
  }
}
