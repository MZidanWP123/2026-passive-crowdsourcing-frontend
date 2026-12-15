import { DEFAULT_DAYS, type DashboardFilters } from "./dashboard.types";

/** URL halaman utama untuk kombinasi filter tertentu. Aman dipakai di server maupun client. */
export function buildDashboardHref(filters: DashboardFilters, overrides: Partial<DashboardFilters> = {}) {
  const next = { ...filters, ...overrides };
  const params = new URLSearchParams();

  if (next.days !== DEFAULT_DAYS) params.set("days", String(next.days));
  if (next.platform) params.set("platform", next.platform);

  const query = params.toString();
  return query ? `/?${query}` : "/";
}
