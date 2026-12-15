import { createAspectNameMap, getAspects } from "@/features/aspects/aspects.service";
import { mockAspects } from "@/features/aspects/aspects.mock";
import type { AspectCategory } from "@/features/aspects/aspects.types";
import { getMockDashboardSummary } from "./dashboard.mock";
import { getDashboardSummary, getMapPoints } from "./dashboard.service";
import { DAY_OPTIONS, DEFAULT_DAYS, type DashboardFilters, type DashboardSummary, type DayOption, type MapPointsResponse } from "./dashboard.types";

export type DataSource = "api" | "mock";

export type DashboardPageData = {
  filters: DashboardFilters;
  summary: DashboardSummary;
  aspects: AspectCategory[];
  /** null bila data peta gagal dimuat (peta tidak memakai data contoh). */
  map: MapPointsResponse | null;
  source: DataSource;
  /** Pesan galat bila sebagian/seluruh data jatuh ke mock. */
  errors: string[];
};

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function parseDashboardFilters(searchParams: SearchParams): DashboardFilters {
  const days = Number(first(searchParams.days));
  const platform = first(searchParams.platform)?.trim().toLowerCase();

  return {
    days: (DAY_OPTIONS as readonly number[]).includes(days) ? (days as DayOption) : DEFAULT_DAYS,
    platform: platform || null,
  };
}

/** Isi nama aspek dari GET /aspects bila BE belum mengirimkan aspect_name. */
function withAspectNames(summary: DashboardSummary, aspects: AspectCategory[]): DashboardSummary {
  const names = createAspectNameMap(aspects);

  return {
    ...summary,
    aspect_counts: summary.aspect_counts.map((item) => ({ ...item, name: names.get(item.code) ?? item.name })),
    latest_posts: summary.latest_posts.map((post) => ({
      ...post,
      aspect_name: (post.aspect_code && names.get(post.aspect_code)) || post.aspect_name,
    })),
  };
}

function describe(error: unknown) {
  return error instanceof Error ? error.message : "Kesalahan tidak diketahui.";
}

export async function loadDashboardPageData(searchParams: SearchParams): Promise<DashboardPageData> {
  const filters = parseDashboardFilters(searchParams);
  const [summaryResult, aspectsResult, mapResult] = await Promise.allSettled([
    getDashboardSummary(filters),
    getAspects(),
    getMapPoints(filters),
  ]);
  const errors: string[] = [];

  const summary = summaryResult.status === "fulfilled" ? summaryResult.value : getMockDashboardSummary(filters);
  if (summaryResult.status === "rejected") errors.push(describe(summaryResult.reason));

  const aspects = aspectsResult.status === "fulfilled" ? aspectsResult.value : mockAspects;
  if (aspectsResult.status === "rejected") errors.push(describe(aspectsResult.reason));
  if (mapResult.status === "rejected") errors.push(describe(mapResult.reason));

  return {
    filters,
    summary: withAspectNames(summary, aspects),
    aspects,
    map: mapResult.status === "fulfilled" ? mapResult.value : null,
    source: summaryResult.status === "fulfilled" ? "api" : "mock",
    errors,
  };
}

export function getLargestMetric<T extends { count: number }>(metrics: T[]): T | null {
  return metrics.reduce<T | null>((largest, item) => (!largest || item.count > largest.count ? item : largest), null);
}
