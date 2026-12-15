import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { DetailList } from "@/components/posts/detail-list";
import { Badge } from "@/components/ui/badge";
import { loadPostDetailPageData } from "@/features/posts/posts.data";
import type { PostHandlingLog } from "@/features/posts/posts.types";
import {
  formatDateTime,
  formatMethod,
  formatPlatform,
  formatPrecision,
  formatPriority,
  formatScore,
  formatSentiment,
  formatStatus,
  formatText,
  priorityTone,
  statusTone,
} from "@/lib/formatters";
import "@/components/dashboard/dashboard.css";
import "@/components/posts/posts.css";

export default async function PostDetailPage(props: PageProps<"/posts/[postId]">) {
  const { postId } = await props.params;
  const rawPostId = Number(postId);
  if (!Number.isInteger(rawPostId) || rawPostId <= 0) notFound();

  const data = await loadPostDetailPageData(rawPostId);
  if (data.status === "not-found") notFound();

  if (data.status === "error") {
    return (
      <DetailShell title={`Unggahan #${rawPostId}`}>
        <div className="data-notice" role="status">
          <strong>Gagal memuat detail unggahan.</strong>
          <span>Pastikan FastAPI/SSH tunnel aktif, lalu muat ulang halaman.</span>
          <small>{data.message}</small>
        </div>
      </DetailShell>
    );
  }

  const { raw_post: raw, processed_post: processed, handling_logs: logs } = data.detail;
  const payloadEntries = Object.entries(raw.raw_payload ?? {});

  return (
    <DetailShell
      title={`Unggahan #${raw.id}`}
      badges={
        <>
          <Badge>{formatPlatform(raw.platform)}</Badge>
          {processed && <Badge tone={statusTone(processed.handling_status)}>{formatStatus(processed.handling_status)}</Badge>}
        </>
      }
      action={
        raw.source_url && (
          <a className="ui-button ui-button--primary posts-source-link" href={raw.source_url} target="_blank" rel="noopener noreferrer">
            Buka unggahan asli ↗
          </a>
        )
      }
    >
      <div className="post-detail-grid">
        <section className="panel post-detail-main">
          <h2>Teks unggahan</h2>
          <blockquote className="post-text">{raw.text_content}</blockquote>
          <DetailList
            items={[
              { label: "Akun", value: raw.author_username },
              { label: "Diposting", value: formatDateTime(raw.posted_at) },
              { label: "Lokasi disebut", value: raw.raw_location },
              { label: "Keyword pencarian", value: raw.search_keyword },
            ]}
          />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <h2>Hasil analisis</h2>
            {processed && <span>{formatMethod(processed.processing_method)}</span>}
          </div>
          {processed ? (
            <>
              <div className="analysis-highlight">
                <div>
                  <small>Aspek</small>
                  <strong>{data.aspect?.name ?? "Belum diklasifikasi"}</strong>
                  {data.aspect && <code>{data.aspect.code}</code>}
                </div>
                <i className={priorityTone(processed.priority_level)}>{formatPriority(processed.priority_level)}</i>
              </div>
              <DetailList
                items={[
                  { label: "Relevan", value: processed.is_relevant ? "Ya" : "Tidak" },
                  { label: "Skor relevansi", value: formatScore(processed.relevance_score) },
                  { label: "Sentimen", value: formatSentiment(processed.sentiment_label) },
                  { label: "Diproses", value: formatDateTime(processed.processed_at) },
                  { label: "Ringkasan", value: processed.summary_text, wide: true },
                  { label: "Alasan prioritas", value: processed.priority_reason, wide: true },
                ]}
              />
            </>
          ) : (
            <p className="muted-text">Unggahan ini belum diproses oleh pipeline preprocessing/model.</p>
          )}
        </section>

        <section className="panel">
          <h2>Lokasi</h2>
          <DetailList
            items={[
              { label: "Kecamatan", value: processed?.district },
              { label: "Kelurahan", value: processed?.subdistrict },
              { label: "Lokasi terekstrak", value: processed?.extracted_location },
              { label: "Presisi", value: formatPrecision(processed?.location_precision) },
              { label: "Sumber lokasi", value: formatText(processed?.location_source) },
              { label: "Keyakinan lokasi", value: formatScore(processed?.location_confidence) },
              {
                label: "Koordinat",
                value: processed?.latitude != null && processed.longitude != null ? `${processed.latitude}, ${processed.longitude}` : null,
              },
              { label: "Area strategis", value: processed ? (processed.is_strategic_area ? "Ya" : "Tidak") : null },
              { label: "Konteks area", value: processed?.area_context, wide: true },
            ]}
          />
        </section>

        <section className="panel">
          <h2>Riwayat penanganan</h2>
          {logs.length === 0 ? <p className="muted-text">Belum ada riwayat penanganan.</p> : <HandlingTimeline logs={logs} />}
        </section>

        <section className="panel post-detail-wide">
          <h2>Data sumber</h2>
          <DetailList
            items={[
              { label: "Sumber ingest", value: formatText(raw.ingestion_source) },
              { label: "ID ingestion run", value: raw.ingestion_run_id },
              { label: "ID sumber", value: raw.source_id },
              { label: "Diterima", value: formatDateTime(raw.received_at) },
              { label: "Dibuat", value: formatDateTime(raw.created_at) },
              { label: "Diperbarui", value: formatDateTime(raw.updated_at) },
            ]}
          />
          {payloadEntries.length > 0 && (
            <details className="raw-payload">
              <summary>Data mentah ({payloadEntries.length} kolom)</summary>
              <DetailList items={payloadEntries.map(([key, value]) => ({ label: key, value: typeof value === "string" ? value : JSON.stringify(value) }))} />
            </details>
          )}
        </section>
      </div>
    </DetailShell>
  );
}

function DetailShell({ title, badges, action, children }: { title: string; badges?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <AppShell>
      <main className="dashboard-page">
        <section className="dashboard-shell">
          <header className="dashboard-header">
            <div>
              <Link className="back-link" href="/posts">← Daftar unggahan</Link>
              <h1>{title}</h1>
              {badges && <div className="post-badges">{badges}</div>}
            </div>
            {action}
          </header>
          {children}
        </section>
      </main>
    </AppShell>
  );
}

function HandlingTimeline({ logs }: { logs: PostHandlingLog[] }) {
  return (
    <ol className="handling-timeline">
      {logs.map((log) => (
        <li key={log.id}>
          <div className="timeline-head">
            <Badge tone={statusTone(log.status)}>{formatStatus(log.status)}</Badge>
            <small>{formatDateTime(log.handled_at ?? log.created_at)}</small>
          </div>
          {log.note && <p>{log.note}</p>}
          {log.updated_by && <small>Oleh {log.updated_by}</small>}
          {[log.proof_url, log.before_evidence_url, log.after_evidence_url].some(Boolean) && (
            <div className="timeline-links">
              {log.proof_url && <a href={log.proof_url} target="_blank" rel="noopener noreferrer">Bukti</a>}
              {log.before_evidence_url && <a href={log.before_evidence_url} target="_blank" rel="noopener noreferrer">Sebelum</a>}
              {log.after_evidence_url && <a href={log.after_evidence_url} target="_blank" rel="noopener noreferrer">Sesudah</a>}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
