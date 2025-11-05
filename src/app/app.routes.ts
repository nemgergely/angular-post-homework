import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'posts',
    loadChildren: () => import('./post/post.routes').then(m => m.postRoutes)
  },
  {
    path: '**',
    redirectTo: 'posts'
  }
];