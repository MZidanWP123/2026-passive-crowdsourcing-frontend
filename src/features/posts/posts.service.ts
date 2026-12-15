import { ApiError, apiGet } from "@/lib/api-client";
import type { PostDetail, PostListItem, PostsApiFilters } from "./posts.types";

const MAX_LIMIT = 200;

/** GET /posts?limit=&platform=&status=&priority=&district= */
export async function getPosts(filters: PostsApiFilters, limit = MAX_LIMIT): Promise<PostListItem[]> {
  return apiGet<PostListItem[]>("/posts", { limit, ...filters });
}

/** GET /posts/{raw_post_id}. Mengembalikan null bila post tidak ditemukan (404). */
export async function getPostDetail(rawPostId: number): Promise<PostDetail | null> {
  try {
    return await apiGet<PostDetail>(`/posts/${rawPostId}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
