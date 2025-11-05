import { Component, effect, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, NgFor } from '@angular/common';
import { Post } from '../post-model';
import { PostService } from '../post-service';

@Component({
  standalone: true,
  imports: [NgFor, CommonModule],
  selector: 'app-posts-list',
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss'
})
export class PostList {
  
  posts: WritableSignal<Post[]>;

  constructor(private postService: PostService, private router: Router) {
    this.posts = this.postService.postsSignal;
  }

  ngOnInit() {
    this.postService.loadFirstTenPosts();
  }

  openDetails(id: number) {
    this.router.navigate(['/posts', id]);
  }

  delete(id: number) {
    this.postService.deletePost(id);
  }
}
