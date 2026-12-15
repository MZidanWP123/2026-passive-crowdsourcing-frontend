import { AppShell } from "@/components/layout/app-shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DataSourceNotice } from "@/components/dashboard/data-source-notice";
import { LatestPostsTable } from "@/components/dashboard/latest-posts-table";
import { MetricCard } from "@/components/dashboard/metric-card";
import { MonitoringSection } from "@/components/dashboard/monitoring-section";
import { getLargestMetric, loadDashboardPageData } from "@/features/dashboard/dashboard.data";
import { DAY_OPTIONS } from "@/features/dashboard/dashboard.types";
import { buildDashboardHref } from "@/features/dashboard/dashboard.url";
import { formatNumber } from "@/lib/formatters";
import "@/components/dashboard/dashboard.css";

const KNOWN_PLATFORMS = ["instagram", "x", "threads"];

export default async function Home(props: PageProps<"/">) {
  const { filters, summary, aspects, map, source, errors } = await loadDashboardPageData(await props.searchParams);

  const dominantAspect = getLargestMetric(summary.aspect_counts);
  const dominantDistrict = getLargestMetric(summary.district_counts);
  const platforms = [...new Set([...KNOWN_PLATFORMS, ...summary.platform_counts.map((item) => item.label.toLowerCase()), ...(filters.platform ? [filters.platform] : [])])];
  const longerDays = DAY_OPTIONS.find((days) => days > filters.days);

  return (
    <AppShell>
      <main className="dashboard-page">
        <section className="dashboard-shell">
          <DashboardHeader filters={filters} />

          <DataSourceNotice
            source={source}
            errors={errors}
            isEmpty={summary.total_posts === 0}
            longerPeriodHref={longerDays ? buildDashboardHref(filters, { days: longerDays }) : null}
            allPlatformsHref={filters.platform ? buildDashboardHref(filters, { platform: null }) : null}
          />

          <section className="metric-grid">
            <MetricCard
              label="Unggahan relevan"
              value={formatNumber(summary.relevant_posts)}
              note={`Dari ${formatNumber(summary.total_posts)} unggahan pada periode ini`}
            />
            <MetricCard
              label="Unggahan prioritas tinggi"
              value={formatNumber(summary.high_priority_posts)}
              note="Memerlukan perhatian lanjutan"
              pill={summary.high_priority_posts > 0 ? "Perlu cek" : undefined}
              alert
            />
            <MetricCard
              label="Aspek dominan"
              value={dominantAspect?.name ?? "Belum tersedia"}
              note={dominantAspect ? `${formatNumber(dominantAspect.count)} unggahan dalam periode ini` : "Belum ada unggahan yang terklasifikasi aspeknya"}
            />
            <MetricCard
              label="Lokasi dominan"
              value={dominantDistrict?.label ?? "Belum tersedia"}
              note={dominantDistrict ? `${formatNumber(dominantDistrict.count)} unggahan menyebut kecamatan ini` : "Belum ada lokasi yang terdeteksi"}
            />
          </section>

          <MonitoringSection filters={filters} platforms={platforms} aspects={aspects.map(({ code, name }) => ({ code, name }))} map={map} />

          <LatestPostsTable posts={summary.latest_posts} />
        </section>
      </main>
    </AppShell>
  );
}
