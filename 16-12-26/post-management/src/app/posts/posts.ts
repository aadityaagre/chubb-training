import { Component, inject, signal } from '@angular/core';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {

  postService = inject(PostService);

  posts = signal<Post[]>([]);

  message = signal('');

  // GET ALL USERS

  loadPosts() {

    this.postService.getPosts().subscribe({

      next: data => {
        this.posts.set(data);
        this.message.set('Posts loaded');
      },

      error: err => {
        console.log(err);
        this.message.set('Unable to load posts');
      }

    });

  }

  // GET USER BY ID

  getPost(id: number) {

    this.postService.getPostById(id).subscribe({

      next: data => {
        console.log(data);
        this.message.set('Post found: ' + data.title);
      },

      error: err => {
        console.log(err);
        this.message.set('Post could not be retrieved');
      }

    });

  }

  // POST

  addPost() {

    let newPost = {
      userId: 1,
      title: 'New Post',
      body: 'This is a new post'
    };

    this.postService.addPost(newPost).subscribe({

      next: data => {

        console.log('Created:', data);

        this.posts.update(oldPosts => [
          ...oldPosts.filter(p => p.id !== data.id),
          data
        ]);

        this.message.set('Post created successfully');

      },

      error: err => {
        console.log(err);
        this.message.set('Unable to create post');
      }

    });

  }

  // PUT

  updatePost(post: Post) {

    let updatedPost = {
      ...post,
      title: 'Updated Post'
    };

    this.postService.updatePost(
      post.id, updatedPost
    ).subscribe({

      next: data => {

        console.log('Updated:', data);

        this.posts.update(oldPosts =>
          oldPosts.map(p => p.id === post.id ? data : p)
        );

        this.message.set('Post updated successfully');

      },

      error: err => {
        console.log(err);
        this.message.set('Unable to update post');
      }

    });

  }

  // PATCH

  patchPost(id: number, patch: Partial<Post>) {

    this.postService.patchPost(id, patch).subscribe({

      next: data => {

        console.log('Patched:', data);

        this.posts.update(oldPosts =>
          oldPosts.map(p => p.id === id ? data : p)
        );

        this.message.set('Post patched successfully');

      },

      error: err => {
        console.log(err);
        this.message.set('Unable to patch post');
      }

    });

  }

  // DELETE

  deletePost(id: number) {

    this.postService.deletePost(id).subscribe({

      next: data => {

        console.log('Deleted:', data);

        this.posts.update(oldPosts =>
          oldPosts.filter(p => p.id !== id)
        );

        this.message.set('Post deleted successfully');

      },

      error: err => {
        console.log(err);
        this.message.set('Unable to delete post');
      }

    });

  }

}