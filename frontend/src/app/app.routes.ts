import { Routes } from '@angular/router';
import { Book } from './component/book/book';
import { Login } from './component/login/login';
import { Feed } from './component/feed/feed';
import { Profile } from './profile/profile';
import { ListOfFollowers } from './component/list-of-followers/list-of-followers';
import { UserPosts } from './component/user-posts/user-posts';
import { Statistic } from './component/statistic/statistic';
import { PostOfFollowing } from './component/post-of-following/post-of-following';
import { Comments } from './component/comments/comments';
import { CreatePost } from './component/create-post/create-post';
import { BookPage } from './component/book-page/book-page';
import { Registration } from './component/registration/registration';
import { ChangePassword } from './component/change-password/change-password';
import { Settings } from './component/settings/settings';
import { EditDetails } from './component/edit-details/edit-details';
import { Mutuals } from './component/mutuals/mutuals';
import { TopReader } from './component/top-reader/top-reader';
import { PopularBooks } from './component/popular-books/popular-books';
import { HighestRating } from './component/highest-rating/highest-rating';
import { PopularAuthors } from './component/popular-authors/popular-authors';
import { AuthGuard } from './service/guards/auth-guard';
import { Navbar } from './component/navbar/navbar';
import { Notifications } from './component/notifications/notifications';
import { Post } from './component/post/post';
import { Dashboards } from './component/dashboards/dashboards';
import { AllUsers } from './component/all-users/all-users';
import { AdminPanel } from './component/admin-panel/admin-panel';
import { AdminGuard } from './service/guards/admin-guard';
import { BooksForAdmin } from './component/books-for-admin/books-for-admin';
import { ReportForPost } from './component/report-for-post/report-for-post';
import { ReportForComment } from './component/report-for-comment/report-for-comment';
import { ReportsForReviewsBooks } from './component/reports-for-reviews-books/reports-for-reviews-books';

export const routes: Routes = [
    {
        path:'books',
        component:Book,
        canActivate:[AuthGuard]
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'feed',
        component:Feed,
        canActivate:[AuthGuard]
    },
    {
        path:'profile/:id',
        component:Profile,
        canActivate:[AuthGuard]
    },
    {
        path:'list-of-followers/:id',
        component:ListOfFollowers,
        canActivate:[AuthGuard]
    },
    {
        path:'getPostByUser/:id',
        component:UserPosts,
        canActivate:[AuthGuard]
    },
    {
        path:'getStatisticByUser/:id',
        component:Statistic,
        canActivate:[AuthGuard]
    },
    {
        path:'getPostByFollowing',
        component:PostOfFollowing,
        canActivate:[AuthGuard]
    },
    {
        path:'getCommentByPost/:postId',
        component:Comments,
        canActivate:[AuthGuard]
    },
    {
        path:'createPost',
        component:CreatePost,
        canActivate:[AuthGuard]
    },
    {
        path:'getBook/:bookId',
        component:BookPage,
        canActivate:[AuthGuard]
    },
    {
        path:'registration',
        component:Registration
    },
    {
        path:'change-password',
        component:ChangePassword,
        canActivate:[AuthGuard]
    },
        {path:'settings',
         component:Settings,
        canActivate:[AuthGuard]
        },
    {
        path:'edit-details',
        component:EditDetails,
        canActivate:[AuthGuard]
    },
    {
        path:'mutuals',
        component:Mutuals,
        canActivate:[AuthGuard]
    },
    {
        path:'topReaders',
        component:TopReader,
        canActivate:[AuthGuard]
    },
    {
        path:'popularBooks',
        component:PopularBooks,
        canActivate:[AuthGuard]
    },
    {
        path:'highestRating',
        component:HighestRating,
        canActivate:[AuthGuard]
    },
    {
        path:'getPopularAuthors',
        component:PopularAuthors,
        canActivate:[AuthGuard]
    },
    
    {
    path:'notifications',
    component:Notifications,
    canActivate:[AuthGuard]
    },
    {
        path:'dashboard',
        component:Dashboards
    },
    {
        path:'getAllUsers',
        component:AllUsers
    },
    {
        path:'admin-panel',
        component:AdminPanel,
        canActivate:[AdminGuard]
    },
    {
        path:'books-for-admin',
        component:BooksForAdmin,
        canActivate:[AdminGuard]
    },
    {
        path:'reportForPost/:post_id',
        component:ReportForPost,
        canActivate:[AdminGuard]
    },
     {
        path:'reportForComment/:comment_id',
        component:ReportForComment,
        canActivate:[AdminGuard]
    },
     {
        path:'reportForReview/:review_id',
        component:ReportsForReviewsBooks,
        canActivate:[AdminGuard]
    },
];
