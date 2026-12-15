import type { ReactNode } from "react";

export type DetailItem = { label: string; value: ReactNode; wide?: boolean };

/** Daftar label-nilai untuk halaman detail. Nilai kosong ditampilkan sebagai "-". */
export function DetailList({ items }: { items: DetailItem[] }) {
  return (
    <dl className="detail-list">
      {items.map((item) => (
        <div key={item.label} className={item.wide ? "is-wide" : undefined}>
          <dt>{item.label}</dt>
          <dd>{item.value === null || item.value === undefined || item.value === "" ? "-" : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
