import Link from "next/link";
import { DAY_OPTIONS, type DashboardFilters, type DayOption } from "@/features/dashboard/dashboard.types";
import { buildDashboardHref } from "@/features/dashboard/dashboard.url";
import { formatPlatform } from "@/lib/formatters";

const dayLabels: Record<DayOption, string> = { 7: "7 hari", 30: "30 hari", 365: "1 tahun", 3650: "Semua data" };

export function DashboardHeader({ filters }: { filters: DashboardFilters }) {
  return (
    <header className="dashboard-header">
      <div>
        <p className="eyebrow">Dinas Lingkungan Hidup Kota Surabaya</p>
        <h1>Dashboard Monitoring Sampah</h1>
        <p className="subtitle">Passive crowdsourcing dari unggahan media sosial publik</p>
      </div>
      <div className="header-actions">
        <nav className="day-switcher" aria-label="Periode">
          {DAY_OPTIONS.map((days) => (
            <Link
              key={days}
              href={buildDashboardHref(filters, { days })}
              className={filters.days === days ? "selected" : ""}
              aria-current={filters.days === days ? "page" : undefined}
              scroll={false}
            >
              {dayLabels[days]}
            </Link>
          ))}
        </nav>
        <span className="outline-button">{filters.platform ? formatPlatform(filters.platform) : "Semua platform"}</span>
        {/* DUMMY: belum ada endpoint export. */}
        <button className="import-button" type="button" disabled title="Belum tersedia">
          Export ringkasan
        </button>
      </div>
    </header>
  );
}
