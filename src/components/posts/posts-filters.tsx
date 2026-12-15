import Link from "next/link";
import { SearchInput } from "@/components/ui/search-input";
import type { AspectCategory } from "@/features/aspects/aspects.types";
import type { PostsPageFilters } from "@/features/posts/posts.types";
import { formatPlatform, formatPriority, formatStatus } from "@/lib/formatters";

const PLATFORMS = ["instagram", "x", "threads", "tiktok", "facebook"];
const PRIORITIES = ["high", "medium", "low"];
const STATUSES = ["need_verification", "in_progress", "resolved", "irrelevant"];

/** Pastikan nilai filter aktif tetap muncul walau tidak ada di daftar bawaan. */
function withCurrent(options: string[], current: string | null) {
  return current && !options.includes(current) ? [...options, current] : options;
}

type PostsFiltersProps = {
  filters: PostsPageFilters;
  aspects: AspectCategory[];
};

export function PostsFilters({ filters, aspects }: PostsFiltersProps) {
  const hasFilter = Object.values(filters).some(Boolean);

  // Form GET biasa: nilai filter masuk ke URL (?platform=...&status=...) lalu diproses di server.
  return (
    <form className="panel posts-filters" action="/posts" method="get">
      <label className="posts-filter posts-filter--search">
        <span>Cari</span>
        <SearchInput name="q" defaultValue={filters.q ?? ""} placeholder="Teks unggahan, akun, atau lokasi" />
      </label>

      <label className="posts-filter">
        <span>Platform</span>
        <select name="platform" defaultValue={filters.platform ?? ""}>
          <option value="">Semua platform</option>
          {withCurrent(PLATFORMS, filters.platform).map((value) => (
            <option key={value} value={value}>{formatPlatform(value)}</option>
          ))}
        </select>
      </label>

      <label className="posts-filter">
        <span>Aspek</span>
        <select name="aspect" defaultValue={filters.aspect ?? ""}>
          <option value="">Semua aspek</option>
          {aspects.map((aspect) => (
            <option key={aspect.code} value={aspect.code}>{aspect.name}</option>
          ))}
        </select>
      </label>

      <label className="posts-filter">
        <span>Prioritas</span>
        <select name="priority" defaultValue={filters.priority ?? ""}>
          <option value="">Semua prioritas</option>
          {withCurrent(PRIORITIES, filters.priority).map((value) => (
            <option key={value} value={value}>{formatPriority(value)}</option>
          ))}
        </select>
      </label>

      <label className="posts-filter">
        <span>Status</span>
        <select name="status" defaultValue={filters.status ?? ""}>
          <option value="">Semua status</option>
          {withCurrent(STATUSES, filters.status).map((value) => (
            <option key={value} value={value}>{formatStatus(value)}</option>
          ))}
        </select>
      </label>

      <label className="posts-filter">
        <span>Kecamatan</span>
        <input className="posts-input" name="district" defaultValue={filters.district ?? ""} placeholder="mis. Wiyung" />
      </label>

      <div className="posts-filter-actions">
        <button className="ui-button ui-button--primary" type="submit">Terapkan</button>
        {hasFilter && (
          <Link className="ui-button ui-button--secondary posts-reset" href="/posts">Reset</Link>
        )}
      </div>
    </form>
  );
}
