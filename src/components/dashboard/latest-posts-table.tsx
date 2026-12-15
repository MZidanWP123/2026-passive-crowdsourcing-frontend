import Link from "next/link";
import type { PostListItem } from "@/features/dashboard/dashboard.types";
import { formatPlatform, formatPriority, formatShortDate, priorityTone } from "@/lib/formatters";

const MAX_ROWS = 10;

export function LatestPostsTable({ posts }: { posts: PostListItem[] }) {
  const rows = posts.slice(0, MAX_ROWS);

  return (
    <section className="panel latest-posts">
      <div className="posts-heading">
        <div>
          <h2>Unggahan Terbaru</h2>
          <p>{rows.length > 0 ? `${rows.length} unggahan relevan terbaru dari hasil pemantauan` : "Unggahan relevan terbaru dari hasil pemantauan"}</p>
        </div>
        <Link className="text-button" href="/posts">
          Lihat semua unggahan
        </Link>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Unggahan</th>
              <th>Platform</th>
              <th>Aspek</th>
              <th>Lokasi</th>
              <th>Prioritas</th>
              <th>Waktu</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr className="empty-row">
                <td colSpan={6}>Belum ada unggahan pada periode dan platform ini.</td>
              </tr>
            ) : (
              rows.map((post) => (
                <tr key={post.raw_post_id}>
                  <td>
                    <strong>{post.author_username ?? "Akun tidak tersedia"}</strong>
                    <span title={post.text_content}>{post.text_content}</span>
                  </td>
                  <td>{formatPlatform(post.platform)}</td>
                  <td>
                    <i className="table-tag">{post.aspect_name ?? "Belum diklasifikasi"}</i>
                  </td>
                  <td>{post.district ?? post.raw_location ?? "Lokasi belum terdeteksi"}</td>
                  <td>
                    <i className={priorityTone(post.priority_level)}>{formatPriority(post.priority_level)}</i>
                  </td>
                  <td>{formatShortDate(post.posted_at ?? post.received_at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
