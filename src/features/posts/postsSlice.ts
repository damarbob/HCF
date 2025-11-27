// src/features/posts/postsSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Post, PaginatedResponse } from "../../core/domain/post";
import { postRepository } from "../../core/repositories/MockPostRepository";

interface PostsState {
  data: Post[];
  total: number;
  loading: boolean;
  error: string | null;
  page: number;
  limit: number;
}

const initialState: PostsState = {
  data: [],
  total: 0,
  loading: false,
  error: null,
  page: 1,
  limit: 10,
};

export const fetchPosts = createAsyncThunk<
  PaginatedResponse<Post>,
  { page: number; limit: number; [key: string]: any }
>("posts/fetchPosts", async ({ page, limit, ...filters }) => {
  const response = await postRepository.getPosts(page, limit, filters);
  return response;
});

export const deletePost = createAsyncThunk<number, number>(
  "posts/deletePost",
  async (id) => {
    await postRepository.deletePost(id);
    return id;
  }
);

export const deletePosts = createAsyncThunk<number[], number[]>(
  "posts/deletePosts",
  async (ids) => {
    await postRepository.deletePosts(ids);
    return ids;
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1; // Reset to first page when limit changes
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch posts";
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        // Optimistic update or refetch can be used.
        // Here we remove it from the current list, but typically a refetch is safer for paginated lists
        // to ensure the next item fills the gap.
        // For simplicity, we filter it out and decrement total.
        state.data = state.data.filter((post) => post.id !== action.payload);
        state.total -= 1;
      })
      .addCase(deletePosts.fulfilled, (state, action) => {
        state.data = state.data.filter(
          (post) => !action.payload.includes(post.id)
        );
        state.total -= action.payload.length;
      });
  },
});

export const { setPage, setLimit } = postsSlice.actions;
export default postsSlice.reducer;
