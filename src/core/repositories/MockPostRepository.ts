// src/core/repositories/MockPostRepository.ts

import { IPostRepository, PaginatedResponse, Post } from "../domain/post";

const MOCK_DATA: Post[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Post Title ${i + 1}`,
  body: `This is the body of post ${i + 1}. It contains some sample text to simulate real content.`,
  userId: Math.floor(i / 10) + 1,
}));

export class MockPostRepository implements IPostRepository {
  private posts: Post[] = [...MOCK_DATA];

  async getPosts(page: number, limit: number): Promise<PaginatedResponse<Post>> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * limit;
        const end = start + limit;
        const data = this.posts.slice(start, end);

        resolve({
          data,
          total: this.posts.length,
          page,
          limit,
        });
      }, 500); // Simulate network latency
    });
  }

  async deletePost(id: number): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.posts = this.posts.filter((post) => post.id !== id);
        resolve();
      }, 300);
    });
  }
}

export const postRepository = new MockPostRepository();
