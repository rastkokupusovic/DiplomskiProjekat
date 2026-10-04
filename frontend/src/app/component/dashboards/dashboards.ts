import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../service/user';
import { BookService } from '../../service/book.service';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-dashboards',
  imports: [],
  templateUrl: './dashboards.html',
  styleUrl: './dashboards.css',
})
export class Dashboards implements OnInit{
  
  number_of_users=signal(0)
  number_of_deactivated_users=signal(0)
  number_of_books=signal(0)
  number_of_reviews=signal(0)
  number_of_posts=signal(0)
  number_of_comments=signal(0)
  number_of_deleted_posts=signal(0)
  number_of_deleted_reviews=signal(0)
  number_of_deleted_comments=signal(0)
  constructor(private userService:User,private bookService:BookService,private postService:PostService){


  }
  ngOnInit(): void {
    this.getNumberOfUsers()
    this.getDeactivatedUser()
    this.getNumberOfBooks()
    this.getNumberOfReviews()
    this.getNumberOfPosts()
    this.getNumberOfComments()
    this.getNumberOfDeletedPosts()
    this.getNumberOfDeletedComments()
    this.getNumberOfDeletedReviews()
  }
  getNumberOfUsers(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.getNumberOfUsers(token).subscribe(res=>{
            this.number_of_users.set(res.numberOfUsers)
            console.log(res)
          })

        }

  }
  getDeactivatedUser(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.userService.getNumberOfDeactivated(token).subscribe(res=>{
            this.number_of_deactivated_users.set(res.numberOfDeactivatedUsers)
            console.log(res)
          })

        }

  }
  getNumberOfBooks(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.bookService.getNumberOfBooks(token).subscribe(res=>{
            this.number_of_books.set(res.number_of_books)
            console.log(res)
          })

        }

  }
  getNumberOfReviews(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.bookService.getNumberOfReviews(token).subscribe(res=>{
            this.number_of_reviews.set(res.number_of_reviews)
            console.log(res)
          })

        }

  }
   getNumberOfPosts(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.postService.getNumberOfPosts(token).subscribe(res=>{
            this.number_of_posts.set(res.number_of_posts)
            console.log(res)
          })

        }

  }
  getNumberOfDeletedPosts(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.postService.getNumberOfDeletedPosts(token).subscribe(res=>{
            this.number_of_deleted_posts.set(res.number_of_deleted_posts)
            console.log(res)
          })

        }

  }
   getNumberOfComments(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.postService.getNumberOfComments(token).subscribe(res=>{
            this.number_of_comments.set(res.number_of_comments)
            console.log("broj komentara",res)
          })

        }

  }
     getNumberOfDeletedReviews(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.bookService.getNumberOfDeletedReviews(token).subscribe(res=>{
            this.number_of_deleted_reviews.set(res.number_of_deleted_reviews)
            console.log(res)
          })

        }

  }
  getNumberOfDeletedComments(){
      const token = localStorage.getItem("access_token")

        if (token != null ){
          this.postService.getNumberOfDeletedComments(token).subscribe(res=>{
            this.number_of_deleted_comments.set(res.number_of_deleted_comments)
            console.log(res)
          })

        }

  }
}
