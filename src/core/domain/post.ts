// src/core/domain/post.ts

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface IPostRepository {
  getPosts(
    page: number,
    limit: number,
    filters?: Record<string, any>
  ): Promise<PaginatedResponse<Post>>;
  deletePost(id: number): Promise<void>;
  deletePosts(ids: number[]): Promise<void>;
}
