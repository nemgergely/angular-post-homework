import { Routes } from '@angular/router';
import { PostDetails } from './post-details/post-details';
import { PostList } from './post-list/post-list';

export const postRoutes: Routes = [
  { 
    path: '', component: PostList 
  },
  { 
    path: ':id', component: PostDetails 
  }
];