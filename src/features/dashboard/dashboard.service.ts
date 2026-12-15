import { apiGet } from "@/lib/api-client";
import type { DashboardFilters, DashboardSummary } from "./dashboard.types";

/** GET /dashboard/summary?days=&platform= */
export async function getDashboardSummary({ days, platform }: DashboardFilters): Promise<DashboardSummary> {
  return apiGet<DashboardSummary>("/dashboard/summary", { days, platform });
}
