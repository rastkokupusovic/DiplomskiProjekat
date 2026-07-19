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

export const routes: Routes = [
    {
        path:'books',
        component:Book
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'feed',
        component:Feed
    },
    {
        path:'profile/:id',
        component:Profile
    },
    {
        path:'list-of-followers/:id',
        component:ListOfFollowers
    },
    {
        path:'getPostByUser/:id',
        component:UserPosts
    },
    {
        path:'getStatisticByUser/:id',
        component:Statistic
    },
    {
        path:'getPostByFollowing',
        component:PostOfFollowing
    },
    {
        path:'getCommentByPost/:postId',
        component:Comments
    },
    {
        path:'createPost',
        component:CreatePost
    },
    {
        path:'getBook/:bookId',
        component:BookPage
    },
    {
        path:'registration',
        component:Registration
    },
    {
        path:'change-password',
        component:ChangePassword
    },
        {path:'settings',
         component:Settings
        },
    {
        path:'edit-details',
        component:EditDetails
    },
    {
        path:'mutuals',
        component:Mutuals
    },
    {
        path:'topReaders',
        component:TopReader
    },
    {
        path:'popularBooks',
        component:PopularBooks
    },
    {
        path:'highestRating',
        component:HighestRating
    },
    {
        path:'getPopularAuthors',
        component:PopularAuthors
    }
];
