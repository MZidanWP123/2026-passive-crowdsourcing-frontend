// Label tampilan untuk nilai enum dari backend. Nama aspek TIDAK di sini:
// nama aspek diambil dari GET /aspects (kolom `name` pada AspectCategory).

const platformLabels: Record<string, string> = {
  instagram: "Instagram",
  x: "X",
  twitter: "X",
  threads: "Threads",
  tiktok: "TikTok",
  facebook: "Facebook",
  youtube: "YouTube",
};

const priorityLabels: Record<string, string> = { high: "Tinggi", medium: "Sedang", low: "Rendah" };

const statusLabels: Record<string, string> = {
  need_verification: "Perlu verifikasi",
  unhandled: "Belum ditangani",
  in_progress: "Sedang ditangani",
  resolved: "Selesai",
};

function humanize(value: string) {
  const text = value.replace(/[_-]+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatPlatform(value: string | null | undefined) {
  if (!value) return "Platform tidak diketahui";
  return platformLabels[value.toLowerCase()] ?? humanize(value);
}

export function formatPriority(value: string | null | undefined) {
  if (!value) return "Belum dinilai";
  return priorityLabels[value.toLowerCase()] ?? humanize(value);
}

/** Kelas CSS badge prioritas yang sudah ada di globals.css: high | medium | low. */
export function priorityTone(value: string | null | undefined) {
  const key = value?.toLowerCase();
  return key === "high" || key === "medium" ? key : "low";
}

export function formatStatus(value: string | null | undefined) {
  if (!value) return "Belum ada status";
  return statusLabels[value.toLowerCase()] ?? humanize(value);
}

/** Kelas tone Badge untuk status penanganan. */
export function statusTone(value: string | null | undefined): "success" | "warning" | "danger" | "neutral" {
  switch (value?.toLowerCase()) {
    case "resolved":
      return "success";
    case "need_verification":
    case "in_progress":
      return "warning";
    case "unhandled":
      return "danger";
    default:
      return "neutral";
  }
}

const sentimentLabels: Record<string, string> = { positive: "Positif", negative: "Negatif", neutral: "Netral" };
const precisionLabels: Record<string, string> = { exact: "Titik tepat", subdistrict: "Kelurahan", district: "Kecamatan", city: "Kota", unknown: "Tidak diketahui" };
const methodLabels: Record<string, string> = { manual: "Manual", model: "Model NLP", ml: "Model NLP", rule: "Rule-based", hybrid: "Hybrid" };

function mapLabel(labels: Record<string, string>, value: string | null | undefined, empty: string) {
  if (!value) return empty;
  return labels[value.toLowerCase()] ?? humanize(value);
}

export const formatSentiment = (value: string | null | undefined) => mapLabel(sentimentLabels, value, "Belum dianalisis");
export const formatPrecision = (value: string | null | undefined) => mapLabel(precisionLabels, value, "Tidak diketahui");
export const formatMethod = (value: string | null | undefined) => mapLabel(methodLabels, value, "-");
export const formatText = (value: string | null | undefined, empty = "-") => (value ? humanize(value) : empty);

/** Skor 0..1 (BE mengirim string desimal, mis. "0.9000") menjadi persen. */
export function formatScore(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") return "-";
  const score = Number(value);
  return Number.isFinite(score) ? `${Math.round(score * 100)}%` : String(value);
}

const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" });
const dateTime = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });

export function formatShortDate(value: string | null | undefined) {
  return value ? shortDate.format(new Date(value)) : "Waktu tidak tersedia";
}

export function formatDateTime(value: string | null | undefined) {
  return value ? `${dateTime.format(new Date(value))} WIB` : "-";
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}
