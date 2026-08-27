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
export enum Type{
    SPAM='SPAM',
    HARASSMENT='HARASSMENT',
    HATE_SPEECH='HATE SPEECH',
    MISINFORMATION='MISINFORMATION',
    OTHER='OTHER',
}