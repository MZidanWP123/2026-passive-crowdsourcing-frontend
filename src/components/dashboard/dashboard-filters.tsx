import Link from "next/link";
import type { ReactNode } from "react";
import type { DashboardFilters as Filters } from "@/features/dashboard/dashboard.types";
import { buildDashboardHref } from "@/features/dashboard/dashboard.url";
import { PRIORITIES, type Priority } from "@/features/dashboard/map.utils";
import { formatPlatform, formatPriority } from "@/lib/formatters";

type AspectOption = { code: string; name: string };

type DashboardFiltersProps = {
  filters: Filters;
  platforms: string[];
  aspects: AspectOption[];
  aspect: string | null;
  onAspectChange: (value: string | null) => void;
  priorities: Priority[];
  onPriorityToggle: (value: Priority) => void;
};

export function DashboardFilters({ filters, platforms, aspects, aspect, onAspectChange, priorities, onPriorityToggle }: DashboardFiltersProps) {
  return (
    <aside className="panel filter-panel">
      <div className="panel-heading">
        <h2>Filter Monitoring</h2>
        <span>Aktif</span>
      </div>

      <FilterGroup title="Platform">
        <Link href={buildDashboardHref(filters, { platform: null })} className={!filters.platform ? "active" : ""} scroll={false}>
          Semua platform
        </Link>
        {platforms.map((platform) => (
          <Link
            key={platform}
            href={buildDashboardHref(filters, { platform })}
            className={filters.platform === platform ? "active" : ""}
            scroll={false}
          >
            {formatPlatform(platform)}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup title="Aspek">
        <button type="button" onClick={() => onAspectChange(null)} className={aspect === null ? "active" : ""}>
          Semua aspek
        </button>
        {aspects.map((item) => (
          <button type="button" key={item.code} onClick={() => onAspectChange(item.code)} className={aspect === item.code ? "active" : ""}>
            {item.name}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup title="Prioritas">
        <div className="priority-options">
          {PRIORITIES.map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={priorities.includes(value)}
              onClick={() => onPriorityToggle(value)}
              className={`${value} ${priorities.includes(value) ? "" : "muted"}`}
            >
              {formatPriority(value)}
            </button>
          ))}
        </div>
      </FilterGroup>

      <p className="filter-note">Platform dan periode berlaku untuk seluruh dashboard. Aspek dan prioritas berlaku untuk peta dan detail area.</p>
    </aside>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="filter-group">
      <h3>{title}</h3>
      <div className="filter-options">{children}</div>
    </section>
  );
}
