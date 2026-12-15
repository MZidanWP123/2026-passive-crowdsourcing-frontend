import Link from "next/link";
import type { DataSource } from "@/features/dashboard/dashboard.data";

type DataSourceNoticeProps = {
  source: DataSource;
  errors: string[];
  isEmpty: boolean;
  longerPeriodHref: string | null;
  allPlatformsHref: string | null;
};

export function DataSourceNotice({ source, errors, isEmpty, longerPeriodHref, allPlatformsHref }: DataSourceNoticeProps) {
  if (source === "mock") {
    return (
      <div className="data-notice" role="status">
        <strong>Gagal terhubung ke API.</strong>
        <span>Dashboard menampilkan data contoh. Pastikan FastAPI/SSH tunnel aktif, lalu muat ulang halaman.</span>
        {errors.length > 0 && <small>{errors.join(" · ")}</small>}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="data-notice info" role="status">
        <strong>{allPlatformsHref ? "Belum ada unggahan untuk platform dan periode ini." : "Belum ada unggahan pada periode ini."}</strong>
        {longerPeriodHref && (
          <span>
            Coba <Link href={longerPeriodHref} scroll={false}>periode yang lebih panjang</Link>.
          </span>
        )}
        {allPlatformsHref && (
          <span>
            {longerPeriodHref ? "Atau tampilkan" : "Coba tampilkan"} <Link href={allPlatformsHref} scroll={false}>semua platform</Link>.
          </span>
        )}
      </div>
    );
  }

  return null;
}
