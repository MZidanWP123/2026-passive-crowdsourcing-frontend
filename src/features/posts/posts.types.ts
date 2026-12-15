// Item list post dipakai bersama oleh dashboard (latest_posts) dan halaman /posts.
export type { PostListItem } from "@/features/dashboard/dashboard.types";

/** Filter yang didukung GET /posts. */
export type PostsApiFilters = {
  platform: string | null;
  status: string | null;
  priority: string | null;
  district: string | null;
};

/** Filter halaman /posts: filter API + filter yang (sementara) diterapkan di FE. */
export type PostsPageFilters = PostsApiFilters & {
  /** Belum didukung GET /posts, difilter di FE berdasarkan aspect_code. */
  aspect: string | null;
  /** Pencarian teks di FE (text_content, akun, lokasi). */
  q: string | null;
};

/** Schema RawSocialPostResponse. */
export type RawSocialPost = {
  id: number;
  ingestion_run_id: number | null;
  source_type: string;
  platform: string;
  source_url: string | null;
  source_id: string | null;
  author_username: string | null;
  posted_at: string | null;
  received_at: string | null;
  text_content: string;
  raw_location: string | null;
  search_keyword: string | null;
  ingestion_source: string;
  raw_payload: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
};

/** Schema ProcessedPostResponse (hasil preprocessing + model NLP). */
export type ProcessedPost = {
  id: number;
  raw_post_id: number;
  is_relevant: boolean;
  relevance_score: string | null;
  main_aspect_id: number | null;
  priority_level: string;
  sentiment_label: string | null;
  summary_text: string | null;
  extracted_location: string | null;
  area_location_id: number | null;
  district: string | null;
  subdistrict: string | null;
  latitude: number | null;
  longitude: number | null;
  location_precision: string | null;
  location_source: string | null;
  location_confidence: string | null;
  priority_reason: string | null;
  area_context: string | null;
  is_strategic_area: boolean;
  handling_status: string;
  processing_method: string;
  processed_at: string | null;
  created_at: string;
  updated_at: string;
};

/** Schema PostHandlingLogResponse. */
export type PostHandlingLog = {
  id: number;
  processed_post_id: number;
  status: string;
  note: string | null;
  proof_url: string | null;
  before_evidence_url: string | null;
  after_evidence_url: string | null;
  handled_at: string | null;
  updated_by: string | null;
  created_at: string;
};

/** Schema PostDetailResponse dari GET /posts/{raw_post_id}. */
export type PostDetail = {
  raw_post: RawSocialPost;
  processed_post: ProcessedPost | null;
  handling_logs: PostHandlingLog[];
};
