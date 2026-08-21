import { Component, OnInit,signal } from '@angular/core';
import { User } from '../../service/user';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { StatusBooks } from '../../models/book';

@Component({
  selector: 'app-statistic',
  imports: [CommonModule],
  templateUrl: './statistic.html',
  styleUrl: './statistic.css',
})
export class Statistic implements OnInit {
  constructor(private userService:User,private route:ActivatedRoute,private router:Router){

  }  
  ngOnInit(): void {
      this.getStatisticByUser()
    }
    list_books=signal<StatusBooks[] | null>(null)
    userId!:string | null
    getStatisticByUser(){
           const token = localStorage.getItem("access_token")

     if (token != null ){
             this.userId=this.route.snapshot.paramMap.get('id')   
        this.userService.getStatusOfBooks(this.userId!,token).subscribe(res=>{
          this.list_books.set(res)
          console.log(res)
        })
   }   
}
   goToBookPage(bookId:string){
    console.log('didid')
    console.log(bookId)
    this.router.navigate([`/getBook/${bookId}`])
  }
  }
