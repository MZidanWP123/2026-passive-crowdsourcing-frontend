import type { DashboardFilters, DashboardSummary, PostListItem } from "./dashboard.types";

// Format nilai mengikuti respons asli FastAPI (platform huruf kecil, kode aspek snake_case,
// status need_verification). Dipakai hanya saat API tidak dapat dihubungi.
const latestPosts: PostListItem[] = [
  { raw_post_id: 1, processed_post_id: 101, source_type: "social_media", platform: "threads", source_url: null, author_username: "@warga_surabaya", posted_at: "2026-09-12T09:20:00Z", received_at: "2026-09-12T09:24:00Z", text_content: "TPS dekat pasar terlihat penuh sejak pagi dan sampah mulai meluber.", raw_location: "Pasar Kenjeran", is_relevant: true, aspect_code: "tps_overload", aspect_name: "TPS Penuh/Overload", priority_level: "high", priority_reason: "Keluhan berulang pada fasilitas umum", area_context: "Sekitar pasar", is_strategic_area: true, district: "Kenjeran", subdistrict: null, location_precision: "district", location_source: "text", handling_status: "need_verification" },
  { raw_post_id: 2, processed_post_id: 102, source_type: "social_media", platform: "x", source_url: null, author_username: "@sby_berbagi", posted_at: "2026-09-12T09:04:00Z", received_at: "2026-09-12T09:06:00Z", text_content: "Tumpukan sampah di tepi jalan belum terangkut dua hari ini.", raw_location: null, is_relevant: true, aspect_code: "waste_pile", aspect_name: "Tumpukan Sampah", priority_level: "medium", priority_reason: null, area_context: null, is_strategic_area: null, district: "Bulak", subdistrict: null, location_precision: "district", location_source: "text", handling_status: "in_progress" },
  { raw_post_id: 3, processed_post_id: null, source_type: "social_media", platform: "instagram", source_url: null, author_username: null, posted_at: null, received_at: "2026-09-12T08:10:00Z", text_content: "Saluran air tertutup sampah plastik setelah hujan semalam.", raw_location: null, is_relevant: null, aspect_code: null, aspect_name: null, priority_level: null, priority_reason: null, area_context: null, is_strategic_area: null, district: "Wonocolo", subdistrict: null, location_precision: null, location_source: null, handling_status: null },
];

function createSummary(relevant: number, highPriority: number, aspectCount: number): DashboardSummary {
  return {
    period_start: "2026-09-06T00:00:00Z",
    period_end: "2026-09-12T23:59:59Z",
    total_posts: relevant + 36,
    relevant_posts: relevant,
    unresolved_posts: 37,
    resolved_posts: 91,
    high_priority_posts: highPriority,
    source_type_counts: [{ label: "social_media", count: relevant }],
    platform_counts: [{ label: "threads", count: 68 }, { label: "x", count: 42 }, { label: "instagram", count: 18 }],
    aspect_counts: [{ code: "waste_pile", name: "Tumpukan Sampah", count: aspectCount }, { code: "tps_overload", name: "TPS Penuh/Overload", count: 31 }],
    district_counts: [{ label: "Kenjeran", count: 18 }, { label: "Bulak", count: 15 }, { label: "Wonocolo", count: 13 }],
    priority_counts: [{ label: "high", count: highPriority }, { label: "medium", count: 34 }, { label: "low", count: 57 }],
    status_counts: [{ label: "need_verification", count: 22 }, { label: "in_progress", count: 15 }],
    latest_posts: latestPosts,
  };
}

const summaryByDays = { 7: createSummary(128, 6, 42), 30: createSummary(496, 11, 146), 365: createSummary(5842, 23, 1711), 3650: createSummary(5842, 23, 1711) };

export function getMockDashboardSummary({ days, platform }: DashboardFilters): DashboardSummary {
  const summary = summaryByDays[days];
  if (!platform) return summary;

  return {
    ...summary,
    platform_counts: summary.platform_counts.filter((item) => item.label === platform),
    latest_posts: summary.latest_posts.filter((post) => post.platform === platform),
  };
}
