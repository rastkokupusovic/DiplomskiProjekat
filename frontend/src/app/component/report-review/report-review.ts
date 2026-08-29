import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Type } from '../../models/report';
import { ReportService } from '../../service/report-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-report-review',
  imports: [CommonModule,FormsModule],
  templateUrl: './report-review.html',
  styleUrl: './report-review.css',
})
export class ReportReview implements OnInit{
  ngOnInit(): void {
    console.log('ovo je stiglo',this.reviewId)
  }
  constructor(private reportService:ReportService){

  }
  @Input() reviewId!:string | null
  reason:string=''
  type=Type
  selectedType:Type=Type.OTHER
  types=[this.type.HARASSMENT,this.type.HATE_SPEECH,this.type.MISINFORMATION,this.type.SPAM,this.type.OTHER]
  
  @Output() popUpClose = new EventEmitter
  reportReview(){
        const token = localStorage.getItem("access_token")
     console.log("iz funkcije",this.reviewId)
     if (token != null ){
        this.reportService.createReportForReview(token,this.reason,this.reviewId!,this.selectedType).subscribe(res=>{
          console.log(this.reason)
          console.log(this.selectedType)
          console.log("res",res.reason)
          console.log(res)

            this.popUpClose.emit()  
        })
    }

  }
  closePopUp(){
    this.popUpClose.emit()
  }

}

