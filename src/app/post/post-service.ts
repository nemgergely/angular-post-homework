import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs/operators';
import { Post } from './post-model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  selectedPostSignal = signal<Post | null>(null);
  postsSignal = signal<Post[]>([]);

  constructor(private http: HttpClient) {}

  loadFirstTenPosts() {
    this.http.get<Post[]>(this.apiUrl).pipe(
      map(posts => posts.slice(0, 10)),
      tap(posts => this.postsSignal.set(posts))
    ).subscribe();
  }

  loadPost(id: number) {
    this.http.get<Post>(`${this.apiUrl}/${id}`).pipe(
      tap(post => this.selectedPostSignal.set(post))
    ).subscribe();
  }

  deletePost(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.postsSignal.update(previous =>
          previous.filter(p => p.id !== id)
        );
      })
    ).subscribe();
  }
}