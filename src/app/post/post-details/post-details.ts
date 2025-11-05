import { Component, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PostService } from '../post-service';
import { Post } from '../post-model';

@Component({
  standalone: true,
  selector: 'app-post-details',
  imports: [CommonModule],
  templateUrl: './post-details.html',
  styleUrl: './post-details.scss'
})
export class PostDetails {

  post: WritableSignal<Post | null>;

  constructor(
    private route: ActivatedRoute,
    private postService: PostService, 
    private router: Router
  ) {
    this.post = this.postService.selectedPostSignal;
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.loadPost(id);
  }

  back() {
    this.router.navigate(['/posts']);
  }
}
