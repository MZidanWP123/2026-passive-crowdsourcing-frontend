import { createAspectNameMap, getAspects } from "@/features/aspects/aspects.service";
import { mockAspects } from "@/features/aspects/aspects.mock";
import type { AspectCategory } from "@/features/aspects/aspects.types";
import { getMockDashboardSummary } from "@/features/dashboard/dashboard.mock";
import type { DataSource } from "@/features/dashboard/dashboard.data";
import { getPostDetail, getPosts } from "./posts.service";
import type { PostDetail, PostListItem, PostsPageFilters } from "./posts.types";

type SearchParams = Record<string, string | string[] | undefined>;

function readParam(searchParams: SearchParams, key: string) {
  const value = searchParams[key];
  const text = (Array.isArray(value) ? value[0] : value)?.trim();
  return text ? text : null;
}

export function parsePostsFilters(searchParams: SearchParams): PostsPageFilters {
  return {
    // platform/status/priority disimpan BE dalam huruf kecil dan filternya case-sensitive.
    platform: readParam(searchParams, "platform")?.toLowerCase() ?? null,
    status: readParam(searchParams, "status")?.toLowerCase() ?? null,
    priority: readParam(searchParams, "priority")?.toLowerCase() ?? null,
    district: readParam(searchParams, "district"),
    aspect: readParam(searchParams, "aspect"),
    q: readParam(searchParams, "q"),
  };
}

function matchesLocalFilters(post: PostListItem, { aspect, q }: PostsPageFilters) {
  if (aspect && post.aspect_code !== aspect) return false;
  if (!q) return true;

  const needle = q.toLowerCase();
  return [post.text_content, post.author_username, post.raw_location, post.district, post.subdistrict, post.aspect_name]
    .some((value) => value?.toLowerCase().includes(needle));
}

export type PostsPageData = {
  filters: PostsPageFilters;
  posts: PostListItem[];
  /** Jumlah post dari API sebelum filter FE (aspek & pencarian). */
  fetchedCount: number;
  aspects: AspectCategory[];
  source: DataSource;
  errors: string[];
};

function describe(error: unknown) {
  return error instanceof Error ? error.message : "Kesalahan tidak diketahui.";
}

export async function loadPostsPageData(searchParams: SearchParams): Promise<PostsPageData> {
  const filters = parsePostsFilters(searchParams);
  const { platform, status, priority, district } = filters;
  const [postsResult, aspectsResult] = await Promise.allSettled([getPosts({ platform, status, priority, district }), getAspects()]);
  const errors: string[] = [];

  const aspects = aspectsResult.status === "fulfilled" ? aspectsResult.value : mockAspects;
  if (aspectsResult.status === "rejected") errors.push(describe(aspectsResult.reason));

  let fetched: PostListItem[];
  if (postsResult.status === "fulfilled") {
    fetched = postsResult.value;
  } else {
    errors.push(describe(postsResult.reason));
    fetched = getMockDashboardSummary({ days: 3650, platform }).latest_posts;
  }

  const names = createAspectNameMap(aspects);
  const posts = fetched
    .map((post) => ({ ...post, aspect_name: (post.aspect_code && names.get(post.aspect_code)) || post.aspect_name }))
    .filter((post) => matchesLocalFilters(post, filters));

  return {
    filters,
    posts,
    fetchedCount: fetched.length,
    aspects,
    source: postsResult.status === "fulfilled" ? "api" : "mock",
    errors,
  };
}

export type PostDetailPageData =
  | { status: "ok"; detail: PostDetail; aspect: AspectCategory | null }
  | { status: "not-found" }
  | { status: "error"; message: string };

export async function loadPostDetailPageData(rawPostId: number): Promise<PostDetailPageData> {
  const [detailResult, aspectsResult] = await Promise.allSettled([getPostDetail(rawPostId), getAspects()]);

  if (detailResult.status === "rejected") return { status: "error", message: describe(detailResult.reason) };
  if (!detailResult.value) return { status: "not-found" };

  const detail = detailResult.value;
  const aspects = aspectsResult.status === "fulfilled" ? aspectsResult.value : mockAspects;
  const aspectId = detail.processed_post?.main_aspect_id;
  // main_aspect_id merujuk ke AspectCategory.id; nama aspek diambil dari GET /aspects.
  const aspect = aspectId != null ? aspects.find((item) => item.id === aspectId) ?? null : null;

  return { status: "ok", detail, aspect };
}
