import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-report-post',
  imports: [FormsModule,CommonModule],
  templateUrl: './report-post.html',
  styleUrl: './report-post.css',
})
export class ReportPost {
  constructor(private reportService:ReportService){

  }
  @Input() postId!:string | null
  reason:string=''
  @Output() popUpClose = new EventEmitter
  reportPost(){
        const token = localStorage.getItem("access_token")

     if (token != null ){
        this.reportService.createReport(token,this.reason,this.postId!).subscribe(res=>{
          console.log(res)

        })
    }

  }
  closePopUp(){
    this.popUpClose.emit()
  }

}

