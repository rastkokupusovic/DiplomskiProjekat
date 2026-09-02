export interface ReportModel{

  reason:string
  post_id:string


}
export interface GetReport{
  time_of_posting:string
  username:string
  is_reviewed:boolean
  number_of_reports:number
  user_id:string
  post_id:string
  IsDeleted:boolean
}
export interface GetReportComment{
  time_of_posting:string
  username:string
  is_reviewed:boolean
  number_of_reports:number
  user_id:string
  comment_id:string
  post_id:string | null
  isDeleted:boolean
  comment_to_comment_id:string | null
}
export interface GetReportReview{
  time_of_posting:string
  username:string
  is_reviewed:boolean
  number_of_reports:number
  user_id:string
  comment_id:string
  review_id:string
  book_id:string
  isDeleted:boolean 
}
export interface ReportPostModel{
  post_id:string,
  text_post:string
  post_photo:string
  reporter_id:string
  reporter_photo:string
  reporter_username:string
  report_id:string
  reason:string
  time_of_report:string
  is_reviewed:boolean
  number_of_reports:string
  post_user_id:string
  post_user_photo:string
  post_username:string
  time_of_posting:string
  type:string
}
export interface ReportCommentModel{
 
  reporter_id:string
  reporter_photo:string
  reporter_username:string
  report_id:string
  reason:string
  time_of_report:string
  is_reviewed:boolean
  type:string
  post_id:string
}
export interface ReportReviewModel{
 
  reporter_id:string
  reporter_photo:string
  reporter_username:string
  report_id:string
  reason:string
  time_of_report:string
  is_reviewed:boolean
  type:string
  book_id:string
}
export enum Type{
    SPAM='SPAM',
    HARASSMENT='HARASSMENT',
    HATE_SPEECH='HATE SPEECH',
    MISINFORMATION='MISINFORMATION',
    OTHER='OTHER',
}