import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { PostListItem } from "@/features/posts/posts.types";
import { formatPlatform, formatPriority, formatShortDate, formatStatus, priorityTone, statusTone } from "@/lib/formatters";

export function PostsTable({ posts }: { posts: PostListItem[] }) {
  return (
    <div className="table-wrap">
      <table className="posts-table">
        <thead>
          <tr>
            <th>Unggahan</th>
            <th>Platform</th>
            <th>Aspek</th>
            <th>Lokasi</th>
            <th>Prioritas</th>
            <th>Status</th>
            <th>Waktu</th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={7}>Tidak ada unggahan yang cocok dengan filter ini.</td>
            </tr>
          ) : (
            posts.map((post) => (
              <tr key={post.raw_post_id}>
                <td>
                  <Link className="post-link" href={`/posts/${post.raw_post_id}`}>
                    <strong>#{post.raw_post_id} · {post.author_username ?? "Akun tidak tersedia"}</strong>
                    <span title={post.text_content}>{post.text_content}</span>
                  </Link>
                </td>
                <td>{formatPlatform(post.platform)}</td>
                <td>
                  <i className="table-tag">{post.aspect_name ?? "Belum diklasifikasi"}</i>
                </td>
                <td>
                  {post.district ?? post.raw_location ?? "Lokasi belum terdeteksi"}
                  {post.district && post.raw_location && <small className="cell-note">{post.raw_location}</small>}
                </td>
                <td>
                  <i className={priorityTone(post.priority_level)}>{formatPriority(post.priority_level)}</i>
                </td>
                <td>
                  <Badge tone={statusTone(post.handling_status)}>{formatStatus(post.handling_status)}</Badge>
                </td>
                <td>{formatShortDate(post.posted_at ?? post.received_at)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
