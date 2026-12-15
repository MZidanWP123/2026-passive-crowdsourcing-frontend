export const DAY_OPTIONS = [7, 30, 365] as const;
export type DayOption = (typeof DAY_OPTIONS)[number];

/** Filter yang sudah didukung GET /dashboard/summary. */
export type DashboardFilters = {
  days: DayOption;
  platform: string | null;
};

export type CountMetric = {
  label: string;
  count: number;
};

/** Schema AspectMetric dari BE hanya berisi code, name, count (tanpa label). */
export type AspectMetric = {
  code: string;
  name: string;
  count: number;
};

export type PostListItem = {
  raw_post_id: number;
  processed_post_id: number | null;
  source_type: string;
  platform: string;
  source_url: string | null;
  author_username: string | null;
  posted_at: string | null;
  received_at: string | null;
  text_content: string;
  raw_location: string | null;
  is_relevant: boolean | null;
  aspect_code: string | null;
  aspect_name: string | null;
  priority_level: string | null;
  priority_reason: string | null;
  area_context: string | null;
  is_strategic_area: boolean | null;
  district: string | null;
  subdistrict: string | null;
  location_precision: string | null;
  location_source: string | null;
  handling_status: string | null;
};

export type DashboardSummary = {
  period_start: string;
  period_end: string;
  total_posts: number;
  relevant_posts: number;
  unresolved_posts: number;
  resolved_posts: number;
  high_priority_posts: number;
  source_type_counts: CountMetric[];
  platform_counts: CountMetric[];
  aspect_counts: AspectMetric[];
  district_counts: CountMetric[];
  priority_counts: CountMetric[];
  status_counts: CountMetric[];
  latest_posts: PostListItem[];
};
