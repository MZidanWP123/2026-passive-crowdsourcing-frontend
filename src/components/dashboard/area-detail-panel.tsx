import Link from "next/link";
import type { MapPoint } from "@/features/dashboard/dashboard.types";
import { NO_DISTRICT, type DistrictSummary } from "@/features/dashboard/map.utils";
import { formatPlatform, formatPriority, formatShortDate } from "@/lib/formatters";

type AreaDetailPanelProps = {
  district: DistrictSummary | null;
  /** Unggahan di titik yang diklik; kosong bila yang dipilih adalah kecamatan. */
  spotPoints: MapPoint[];
  onClearSpot: () => void;
};

export function AreaDetailPanel({ district, spotPoints, onClearSpot }: AreaDetailPanelProps) {
  if (!district) {
    return (
      <aside className="panel detail-panel">
        <div className="panel-heading"><h2>Detail Area</h2></div>
        <p className="area-empty">Belum ada area yang bisa ditampilkan.</p>
      </aside>
    );
  }

  const isSpot = spotPoints.length > 0;
  const posts = isSpot ? spotPoints : district.points;

  return (
    <aside className="panel detail-panel">
      <div className="panel-heading">
        <h2>Detail Area</h2>
      </div>
      <div className={`area-status tone-${district.priority}`}>
        <div>
          <strong>{district.name}</strong>
          <p>{district.points.length} unggahan di peta</p>
        </div>
        <span className={district.priority} title="Prioritas tertinggi di kecamatan ini">{formatPriority(district.priority)}</span>
      </div>
      <div className="detail-section">
        <h3>Aspek dominan</h3>
        <div className="tag-list">
          {district.aspects.slice(0, 4).map((aspect) => (
            <span key={aspect.name}>{aspect.name} ({aspect.count})</span>
          ))}
        </div>
      </div>
      <div className="detail-section area-posts-section">
        <h3>{isSpot ? `Unggahan di titik ini (${posts.length})` : `Unggahan di kecamatan ini (${posts.length})`}</h3>
        {isSpot && posts.length < district.points.length && (
          <button type="button" className="text-button" onClick={onClearSpot}>Tampilkan semua di {district.name}</button>
        )}
        <ul className="area-posts">
          {posts.map((post) => (
            <li key={post.processed_post_id} className="source-card">
              <strong>{post.aspect_name ?? "Belum diklasifikasi"}</strong>
              <p>{post.text_content}</p>
              <span>
                {formatPlatform(post.platform)} · {formatShortDate(post.posted_at)} · Prioritas {formatPriority(post.priority_level).toLowerCase()}
              </span>
              <span>{post.extracted_location ?? "Lokasi tidak disebut"}{post.is_approximate && " (perkiraan)"}</span>
              {post.raw_post_id != null && <Link href={`/posts/${post.raw_post_id}`}>Lihat detail</Link>}
              {post.source_url && <a href={post.source_url} target="_blank" rel="noopener noreferrer">Buka unggahan asli ↗</a>}
            </li>
          ))}
        </ul>
        {district.name !== NO_DISTRICT && (
          <Link className="text-button" href={`/posts?district=${encodeURIComponent(district.name)}`}>Lihat di daftar unggahan</Link>
        )}
      </div>
    </aside>
  );
}
