import { Component } from '@angular/core';
import { Book } from '../book/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  
showBooks:boolean=true





openBooksPage(){
  this.showBooks=true
}

}


