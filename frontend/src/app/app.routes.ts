import { Routes } from '@angular/router';
import { Book } from './component/book/book';
import { Login } from './component/login/login';
import { Feed } from './component/feed/feed';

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
    }
];
