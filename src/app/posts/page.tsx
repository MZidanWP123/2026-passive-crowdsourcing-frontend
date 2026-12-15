import { AppShell } from "@/components/layout/app-shell";
import { PostsFilters } from "@/components/posts/posts-filters";
import { PostsTable } from "@/components/posts/posts-table";
import { loadPostsPageData } from "@/features/posts/posts.data";
import { formatNumber } from "@/lib/formatters";
import "@/components/dashboard/dashboard.css";
import "@/components/posts/posts.css";

export default async function PostsPage(props: PageProps<"/posts">) {
  const { filters, posts, fetchedCount, aspects, source, errors } = await loadPostsPageData(await props.searchParams);
  const filteredLocally = Boolean(filters.aspect || filters.q);

  return (
    <AppShell>
      <main className="dashboard-page">
        <section className="dashboard-shell">
          <header className="dashboard-header">
            <div>
              <p className="eyebrow">Hasil pemantauan</p>
              <h1>Daftar Unggahan</h1>
              <p className="subtitle">Unggahan media sosial publik beserta hasil analisis aspek, prioritas, dan lokasi</p>
            </div>
          </header>

          {source === "mock" && (
            <div className="data-notice" role="status">
              <strong>Gagal terhubung ke API.</strong>
              <span>Menampilkan data contoh. Pastikan FastAPI/SSH tunnel aktif, lalu muat ulang halaman.</span>
              {errors.length > 0 && <small>{errors.join(" · ")}</small>}
            </div>
          )}

          <PostsFilters filters={filters} aspects={aspects} />

          <section className="panel latest-posts">
            <div className="posts-heading">
              <div>
                <h2>{formatNumber(posts.length)} unggahan</h2>
                <p>
                  {filteredLocally
                    ? `Dari ${formatNumber(fetchedCount)} unggahan yang diambil dari API, disaring berdasarkan aspek/pencarian.`
                    : "Diurutkan dari yang terbaru. Klik unggahan untuk melihat detail hasil analisis."}
                </p>
              </div>
            </div>
            <PostsTable posts={posts} />
          </section>
        </section>
      </main>
    </AppShell>
  );
}
