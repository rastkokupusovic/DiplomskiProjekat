import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Type } from '../../models/report';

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
  type=Type
  selectedType:Type=Type.OTHER
  types=[this.type.HARASSMENT,this.type.HATE_SPEECH,this.type.MISINFORMATION,this.type.SPAM,this.type.OTHER]
  
  @Output() popUpClose = new EventEmitter
  reportPost(){
        const token = localStorage.getItem("access_token")

     if (token != null ){
        this.reportService.createReport(token,this.reason,this.postId!,this.selectedType).subscribe(res=>{
          console.log(res)
            this.popUpClose.emit()  
        })
    }

  }
  closePopUp(){
    this.popUpClose.emit()
  }

}

