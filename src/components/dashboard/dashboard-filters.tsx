"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { DashboardFilters as Filters } from "@/features/dashboard/dashboard.types";
import { buildDashboardHref } from "@/features/dashboard/dashboard.url";
import { formatPlatform } from "@/lib/formatters";

type AspectOption = { code: string; name: string };
type Priority = "high" | "medium" | "low";

const priorityOptions: { value: Priority; label: string }[] = [
  { value: "high", label: "Tinggi" },
  { value: "medium", label: "Sedang" },
  { value: "low", label: "Rendah" },
];

type DashboardFiltersProps = {
  filters: Filters;
  platforms: string[];
  aspects: AspectOption[];
};

export function DashboardFilters({ filters, platforms, aspects }: DashboardFiltersProps) {
  // Aspek & prioritas belum didukung GET /dashboard/summary, jadi masih state lokal (belum memfilter data).
  const [aspect, setAspect] = useState<string | null>(null);
  const [priorities, setPriorities] = useState<Priority[]>(["high", "medium", "low"]);
  const togglePriority = (value: Priority) =>
    setPriorities((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));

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
        <button type="button" onClick={() => setAspect(null)} className={aspect === null ? "active" : ""}>
          Semua aspek
        </button>
        {aspects.map((item) => (
          <button type="button" key={item.code} onClick={() => setAspect(item.code)} className={aspect === item.code ? "active" : ""}>
            {item.name}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup title="Prioritas">
        <div className="priority-options">
          {priorityOptions.map((item) => (
            <button
              type="button"
              key={item.value}
              onClick={() => togglePriority(item.value)}
              className={`${item.value} ${priorities.includes(item.value) ? "" : "muted"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </FilterGroup>

      <p className="filter-note">Filter platform dan periode sudah terhubung ke API. Filter aspek dan prioritas menunggu dukungan endpoint.</p>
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
