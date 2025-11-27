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

  async getPosts(
    page: number,
    limit: number,
    filters: Record<string, any> = {}
  ): Promise<PaginatedResponse<Post>> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filteredPosts = this.posts;
        const sortParams = ["id", "title", "body"];

        Object.keys(filters).forEach((key) => {
          if (sortParams.includes(key)) {
            return;
          }
          const filterValue = String(filters[key]).toLowerCase();
          if (filterValue) {
            filteredPosts = filteredPosts.filter((post) =>
              String((post as any)[key]).toLowerCase().includes(filterValue)
            );
          }
        });

        const sortBy = Object.keys(filters).find((key) =>
          sortParams.includes(key)
        );

        if (sortBy) {
          const sortOrder = filters[sortBy];
          filteredPosts.sort((a, b) => {
            const valA = (a as any)[sortBy];
            const valB = (b as any)[sortBy];
            if (valA < valB) {
              return sortOrder === "asc" ? -1 : 1;
            }
            if (valA > valB) {
              return sortOrder === "asc" ? 1 : -1;
            }
            return 0;
          });
        }

        const start = (page - 1) * limit;
        const end = start + limit;
        const data = filteredPosts.slice(start, end);

        resolve({
          data,
          total: filteredPosts.length,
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

  async deletePosts(ids: number[]): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.posts = this.posts.filter((post) => !ids.includes(post.id));
        resolve();
      }, 300);
    });
  }
}

export const postRepository = new MockPostRepository();
