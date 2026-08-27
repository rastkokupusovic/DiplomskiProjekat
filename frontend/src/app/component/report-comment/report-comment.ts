import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReportService } from '../../service/report-service';
import { Type } from '../../models/report';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-report-comment',
  imports: [FormsModule],
  templateUrl: './report-comment.html',
  styleUrl: './report-comment.css',
})
export class ReportComment {
 constructor(private reportService:ReportService){

  }
  @Input() postId!:string | null
  reason:string=''
  
  selectedType:Type=Type.OTHER

  
  @Output() popUpClose = new EventEmitter
  reportComment(){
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