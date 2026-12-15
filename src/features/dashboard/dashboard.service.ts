import { apiGet } from "@/lib/api-client";
import type { DashboardFilters, DashboardSummary, MapPointsResponse } from "./dashboard.types";

/** GET /dashboard/summary?days=&platform= */
export async function getDashboardSummary({ days, platform }: DashboardFilters): Promise<DashboardSummary> {
  return apiGet<DashboardSummary>("/dashboard/summary", { days, platform });
}

/** GET /dashboard/map-points?days=&platform= */
export async function getMapPoints({ days, platform }: DashboardFilters): Promise<MapPointsResponse> {
  return apiGet<MapPointsResponse>("/dashboard/map-points", { days, platform });
}
