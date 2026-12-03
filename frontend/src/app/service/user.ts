import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FollowersList, NeumberOfFollowers, UserLogin,UserModel,NumberOfFollowing, FollowingList, PostModel, LikedModel, DoesFollow, UserActive, UserModelEdit, MutualsModel, TopReadersModel, IsCorrectPassword, ProfilePhoto, NumberOfUsers, NumberOfDeactivatedUsers, AllUsersModel, ReasonModel, SuspendAccount} from '../models/user';
import { last, Observable } from 'rxjs';
import { BookStatus, ChangeStatus, StatusBooks } from '../models/book'
import {jwtDecode} from 'jwt-decode';
import { CreateReview, ReviewResponse } from '../models/reviews';
import { Comment, CommentModel, CreateComment } from '../models/comment';
import { CreatePost } from '../component/create-post/create-post';
import { Registration } from '../component/registration/registration';
import { EditPost } from '../component/edit-post/edit-post';
import { EditPostModel } from '../models/post';
import { Profile } from '../profile/profile';
import { signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Notification } from '../models/notification';
@Injectable({
  providedIn: 'root',
})
export class User {
  constructor(private http:HttpClient){

  }
   apiUser:string="http://127.0.0.1:8080/users"
  apiLogin:string ="http://127.0.0.1:8080/users/login"
 
  login(userLogin:UserLogin):Observable<any>{

        
        return this.http.post(this.apiLogin,userLogin)
    }
     
   getDecodedAccessToken(token:any): any {
      return jwtDecode(token)
    }
  getInformation(userId:string,token: string):Observable<UserModel>{
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<UserModel>(this.apiUser+`/get_user?user_id=${userId}`,{headers})
  }
  getNumberofFollowers(userId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<NeumberOfFollowers>(this.apiUser+`/number_of_followers?user_id=${userId}`,{headers})


  }
   getNumberofFollowing(userId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<NumberOfFollowing>(this.apiUser+`/number_of_following?user_id=${userId}`,{headers})


  }
  getFollowersByUser(userId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<FollowersList[]>(this.apiUser+`/get_followers?user_id=${userId}`,{headers})
  }
   getFollowingsByUser(userId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<FollowingList[]>(this.apiUser+`/get_following?user_id=${userId}`,{headers})
  }
    getPostsByUser(userId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<PostModel[]>(this.apiUser+`/get_post_by_userId?user_id=${userId}`,{headers})
  }
  getReviewsByUser(userId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<ReviewResponse[]>(this.apiUser+`/get_reviews_by_user?user_id=${userId}`,{headers})
  }
  likePost(postId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.post<PostModel[]>(this.apiUser+`/like_post?post_id=${postId}`,{},{headers})
  }
  unlikePost(postId:string,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.delete<PostModel[]>(this.apiUser+`/unlike_post?post_id=${postId}`,{headers})
  }
    liked(postId:string,token:string){
       const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<LikedModel>(this.apiUser+`/is_liked?post_id=${postId}`,{headers})
  }
    getStatusOfBooks(userId:string,token:string){
        const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
      return this.http.get<StatusBooks[]>(this.apiUser+`/get_status_of_books?user_id=${userId}`,{headers})
    }

    getPostsByFollowing(token:string){
       const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<PostModel[]>(this.apiUser+`/get_post_by_following_users`,{headers})
    }

    getCommentsByPost(postId:string,token:string){
       const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.get<Comment[]>(this.apiUser+`/get_comments_for_post?post_id=${postId}`,{headers})
    }
    

  createPost(text_post: string, file: File | null, token: string) {
    const form = new FormData();

    form.append('text_post', text_post);

    if (file != null) {
      form.append('file', file);
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<CreatePost>(
      this.apiUser + '/create_post',
      form,
      { headers }
    );
  }

 


      likeComment(comment_id:string | null,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.post<CommentModel>(this.apiUser+`/like_comment?comment_id=${comment_id}`,{},{headers})
  }
     unlikeComment(comment_id:string | null,token:string){
    const headers = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return this.http.delete<CommentModel>(this.apiUser+`/unlike_comment?comment_id=${comment_id}`,{headers})
  }

  
  createComment(text_com:string,photo:string | null,post_id:string,token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post<CreateComment>(this.apiUser+`/post_comment_to_post?post_id=${post_id}`,{text_com,photo},{headers})
}
    createCommentToComment(text_com:string,photo:string | null,comment_id:string,token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post<CreateComment>(this.apiUser+`/post_comment_to_comment?comment_id=${comment_id}`,{text_com,photo},{headers})
}

  get_review_by_book_user(book_id:string,token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<ReviewResponse>(this.apiUser+`/get_review_by_book?book_id=${book_id}`,{headers})
}

  get_status_by_book_user(book_id:string,token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<BookStatus>(this.apiUser+`/get_status_by_book_and_user?book_id=${book_id}`,{headers})
} 
    createReview(book_id:string,rate:number,description:string,token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post<CreateReview>(this.apiUser+`/add_review_to_book?book_id=${book_id}`,{rate,description},{headers})
  }
    changeStatusOfBookToDone(book_id:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post<ChangeStatus>(this.apiUser+`/change_status_of_book?book_id=${book_id}&status=done`,{},{headers})
    }
     changeStatusOfBookToPlanningToRead(book_id:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post<ChangeStatus>(this.apiUser+`/change_status_of_book?book_id=${book_id}&status=planning_to_read`,{},{headers})
    }
     changeStatusOfBookToReading(book_id:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post<ChangeStatus>(this.apiUser+`/change_status_of_book?book_id=${book_id}&status=reading`,{},{headers})
    }
    doesUserFollow(token:string){
          const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
        return this.http.get<FollowingList[]>(this.apiUser+`/does_user_follow`,{headers})
    }
    startFollowing(user_id:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post(this.apiUser+`/follow?user_to_follow=${user_id}`,{},{headers})
    }
    stopFollowing(user_id:string,token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.delete(this.apiUser+`/stop_following?user_to_stop_following=${user_id}`,{headers})
    }
    doesUserFollowthisUser(user_id:string,token:string){
          const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
        return this.http.get<DoesFollow>(this.apiUser+`/does_user_follow_this_user?user_id=${user_id}`,{headers})
    }
    registration(first_name:string,last_name:string,username:string,gmail:string,birth_date:string,role:string,password:string,password2:string,photo:string,bio:string){
      return this.http.post<Registration>(this.apiUser+'/registration',{first_name,last_name,username,gmail,birth_date,role,password,password2,photo,bio},{})
    }
    newPassword(newPassword:string,newPassword2:string,current_password:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post(this.apiUser+`/change_password?newPassword=${newPassword}&newPassword2=${newPassword2}&current_password=${current_password}`,{},{headers})
    }
    isUserActive(user_id:string){
        return this.http.get<UserActive>(this.apiUser+`/active_user?user_id=${user_id}`)
    }
    activateAccount(username:string,password:string){
      return this.http.post<UserLogin>(this.apiUser+`/activation_account`,{username,password},{})
    }
    editDetails(first_name:string,last_name:string,username:string,gmail:string,birth_date:string,photo:string,bio:string,token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
        return this.http.patch<UserModelEdit>(this.apiUser+`/update_details`,{first_name,last_name,username,gmail,birth_date,photo,bio},{headers})
    }
    deactivationAccount(password:string,token:string){
          const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.post(this.apiUser+'/deactivation_account',{password},{headers})
    }
      getMutuals(token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<MutualsModel[]>(this.apiUser+`/mutuals`,{headers})
    }
        getTopReaders(token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<TopReadersModel[]>(this.apiUser+`/top_readers_books`,{headers})
    }
  
    isLogged =signal<boolean>(
  localStorage.getItem("access_token") !== null
);

  isLoggedd(){
      const isLoogedIn =localStorage.getItem("access_token")
      console.log(isLoogedIn)
      if (isLoogedIn!=null){
        return true
      }
      return false
    }
    
    searchUsers(full_name:string,token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<UserModel[]>(this.apiUser+`/search_user?full_name=${full_name}`,{headers})
    }
    deletePost(post_id:string,token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.delete<PostModel>(this.apiUser+`/delete_post?post_id=${post_id}`,{headers})
    }
  
   editPost(text_post:string,file:File | null,post_id:string,token:string){
      const form=new FormData()
      form.append('text_post',text_post)
      form.append('post_id',post_id)
      if (file !=null){
         form.append('file',file)
      }
    
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
    return this.http.patch<EditPostModel>(this.apiUser+`/edit_post`,form,{headers})
    }

    editReview(review_id:string,rate:number,description:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })

      return this.http.patch<CreateReview>(this.apiUser+`/edit_review?review_id=${review_id}&rate=${rate}&description=${description}`,{},{headers})

    }
    checkPassword(password:string,token:string){
       const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<IsCorrectPassword>(this.apiUser+`/check_password?password=${password}`,{headers})
    }
   uploadPhoto(file: File, token: string) {
  const formData = new FormData();
  formData.append('file', file);

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.post<ProfilePhoto>(this.apiUser + '/upload_profile_photo',formData, { headers }
  );
}
  showNotifications(token:string){
      const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.get<Notification[]>(this.apiUser+`/getNotifications`,{headers})
  }
  showNotificationsNav(token:string){
      const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.get<Notification[]>(this.apiUser+`/getNotificationsNavbar`,{headers})
  }
  deleteAllNotifications(token:string){
    const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.delete(this.apiUser+"/deleteAllNotifications",{headers})
  }

    getNumberOfUsers(token:string){
      const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.get<NumberOfUsers>(this.apiUser+`/getCountOfUsers`,{headers})
  }

    getNumberOfDeactivated(token:string){
      const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.get<NumberOfDeactivatedUsers>(this.apiUser+`/getCountOfDeactivatedUsers`,{headers})
  }

  getAllUsers(token:string){
      const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.get<AllUsersModel[]>(this.apiUser+`/getAllUsers`,{headers})
  }
  giveAdminRole(user_id:string,token:string){
        const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.patch(this.apiUser+`/giveAdminRole?user_id=${user_id}`,{},{headers})
  }

      
    searchUsersByAdmin(full_name:string,token:string){
        const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<AllUsersModel[]>(this.apiUser+`/search_user?full_name=${full_name}`,{headers})
    }

  allPostsForAdmin(token:string){
      const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
       return this.http.get<PostModel[]>(this.apiUser+`/all_post`,{headers})
    }
  getReason(username:string){
    
  return this.http.get<ReasonModel>(this.apiUser+`/getReasonSuspension/?username=${username}`,{})
  }
  suspendAccount(user_id:string,reason:string,token:string){
     const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
       return this.http.post<SuspendAccount>(this.apiUser+`/suspened_user/?user_id=${user_id}&reason=${reason}`,{},{headers})
    }
  getUserByActivity(activity:boolean,token:string){
    const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
      return this.http.get<AllUsersModel[]>(this.apiUser+`/searchByActivity?activity=${activity}`,{headers})
  }
  deleteSuspension(user_id:string,token:string){
    const headers  =new HttpHeaders({
         'Authorization':`Bearer ${token}`
      })
    return this.http.delete(this.apiUser+`/deleteSuspensionAccount?user_id=${user_id}`,{headers})
  }
   
  }
  


