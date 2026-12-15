# Audit Struktur Frontend

Dokumen ini menjadi acuan pengembangan frontend Dashboard Monitoring Sampah Surabaya. Fokusnya adalah menjaga frontend sebagai dashboard yang hanya mengambil data dari FastAPI, tanpa akses langsung ke PostgreSQL/PostGIS.

## Status Saat Ini

MVP dashboard sudah berjalan pada satu halaman di `src/app/page.tsx`. Komponen, state interaktif, dan mock data masih berada dalam file tersebut agar tahap visual dapat dibuat cepat.

Pendekatan ini tepat untuk MVP, tetapi tidak ideal untuk tahap integrasi API karena satu file akan cepat menjadi sulit dibaca. Saat backend mulai dipakai, kode perlu dipisahkan berdasarkan tanggung jawab: halaman, UI, domain data, dan utilitas.

## Struktur Target

```text
src/
  app/
    layout.tsx
    page.tsx
    dashboard/
      page.tsx
    unggahan/
      page.tsx
    peta/
      page.tsx

  components/
    dashboard/
      metric-card.tsx
      dashboard-filters.tsx
      complaint-map-placeholder.tsx
      area-detail-panel.tsx
      latest-posts-table.tsx
    layout/
      app-header.tsx
      sidebar.tsx
    ui/
      badge.tsx
      empty-state.tsx
      loading-state.tsx

  features/
    dashboard/
      dashboard.types.ts
      dashboard.service.ts
      dashboard.mapper.ts
      dashboard.mock.ts
    posts/
      posts.types.ts
      posts.service.ts
      posts.mapper.ts
      posts.mock.ts
    locations/
      locations.types.ts
      locations.service.ts

  hooks/
    use-dashboard-data.ts
    use-posts-data.ts

  lib/
    api-client.ts
    formatters.ts
    constants.ts

  types/
    api.ts
    filters.ts

docs/
  frontend-architecture-audit.md
```

## Penjelasan Folder

| Folder | Tanggung jawab | Contoh |
| --- | --- | --- |
| `src/app` | Routing dan halaman Next.js. File `page.tsx` menentukan URL yang dapat dibuka pengguna. | `src/app/dashboard/page.tsx` merender halaman `/dashboard`. |
| `src/components` | Komponen visual yang dapat digunakan ulang. Komponen di sini tidak perlu tahu alamat endpoint API. | `metric-card.tsx` menerima `label`, `value`, dan `note`, lalu hanya menampilkan kartu ringkasan. |
| `src/components/dashboard` | UI yang khusus untuk dashboard, tetapi tetap tidak melakukan `fetch` sendiri. | `latest-posts-table.tsx` menerima daftar unggahan dari halaman atau hook. |
| `src/components/layout` | Elemen tampilan bersama antarhalaman. | `app-header.tsx` berisi judul aplikasi dan navigasi. |
| `src/components/ui` | Elemen UI kecil yang generik dan bisa dipakai seluruh aplikasi. | `badge.tsx` untuk status prioritas Tinggi/Sedang/Rendah. |
| `src/features` | Logika berdasarkan domain bisnis/data. Setiap feature menyimpan tipe data, request API, mapper, dan mock data domain tersebut. | Folder `dashboard` menangani ringkasan dashboard, sedangkan `posts` menangani daftar unggahan. |
| `src/features/dashboard` | Kontrak dan pengolahan data dari `GET /dashboard/summary?days=365`. | `dashboard.service.ts` memanggil endpoint, `dashboard.mapper.ts` menyesuaikan respons backend menjadi data yang mudah dipakai UI. |
| `src/features/posts` | Kontrak dan pengolahan data dari `GET /posts?limit=10`. | `posts.service.ts` memanggil endpoint, `posts.types.ts` mendefinisikan bentuk satu unggahan. |
| `src/features/locations` | Data lokasi, kecamatan, titik koordinat, atau GeoJSON jika peta siap. | Ketika PostGIS sudah digunakan, feature ini dapat mengubah respons koordinat menjadi titik peta. |
| `src/hooks` | Menggabungkan pengambilan data, loading, error, dan state halaman agar `page.tsx` tetap ringkas. | `use-dashboard-data.ts` mengembalikan `{ data, isLoading, error }`. |
| `src/lib` | Utilitas teknis umum yang tidak terikat satu domain. | `api-client.ts` menyimpan dasar `fetch`, base URL, dan penanganan error. |
| `src/types` | Tipe lintas feature. Jangan menaruh tipe khusus dashboard di sini. | `api.ts` dapat berisi tipe umum seperti `ApiError`; `filters.ts` berisi tipe `DashboardFilters`. |
| `docs` | Keputusan arsitektur, kontrak API, dan catatan pengembangan agar mudah dipahami saat pengerjaan berlanjut. | Dokumen ini dan nanti `api-integration.md`. |

## Contoh Alur Data

Misalnya backend mengembalikan ringkasan dashboard:

```text
FastAPI
  GET /dashboard/summary?days=7
        |
        v
dashboard.service.ts
  melakukan request dengan api-client.ts
        |
        v
dashboard.mapper.ts
  menyesuaikan nama/format field respons API untuk UI
        |
        v
use-dashboard-data.ts
  mengelola data, loading, dan error
        |
        v
app/dashboard/page.tsx
  menyusun layout halaman
        |
        v
components/dashboard/metric-card.tsx
  menampilkan nilai "128 unggahan relevan"
```

Contoh penting: `metric-card.tsx` tidak boleh memanggil `GET /dashboard/summary`. Komponen itu cukup menerima data yang sudah siap ditampilkan. Dengan begitu, desain kartu bisa dipakai lagi tanpa mengubah logika API.

## Contoh Pembagian File

Saat integrasi dimulai, dashboard MVP yang saat ini ada dalam satu file dapat dipisahkan seperti ini:

```text
app/dashboard/page.tsx
  -> menyusun DashboardFilters, MetricCard, ComplaintMapPlaceholder,
     AreaDetailPanel, dan LatestPostsTable.

features/dashboard/dashboard.service.ts
  -> getDashboardSummary(days)
  -> request ke GET /dashboard/summary?days={days}

features/posts/posts.service.ts
  -> getLatestPosts(limit)
  -> request ke GET /posts?limit={limit}

components/dashboard/latest-posts-table.tsx
  -> menerima props posts: Post[]
  -> tidak tahu endpoint maupun database.
```

## Aturan Penempatan Kode

1. `page.tsx` mengatur komposisi halaman, bukan tempat menyimpan semua markup dan data mock.
2. Komponen UI tidak mengakses API secara langsung kecuali memang komponen tersebut sengaja dirancang sebagai komponen data-aware.
3. Semua pemanggilan FastAPI dipusatkan di `features/*/*.service.ts` melalui `lib/api-client.ts`.
4. Bentuk respons backend tidak langsung dipakai di seluruh UI. Gunakan `mapper.ts` jika nama field atau format tanggal perlu disesuaikan.
5. Mock data diletakkan dekat feature yang memakainya, bukan di komponen visual.
6. `components/ui` hanya untuk elemen generik; jangan masukkan komponen seperti `ComplaintMap` ke sana karena itu spesifik dashboard.
7. Peta nyata ditambahkan setelah backend memiliki koordinat atau GeoJSON yang konsisten. Placeholder visual tetap dapat hidup di `components/dashboard` hingga saat itu.

## Rencana Migrasi dari MVP

1. Pindahkan data statis dashboard dan unggahan dari `src/app/page.tsx` ke `features/dashboard/dashboard.mock.ts` dan `features/posts/posts.mock.ts`.
2. Pecah bagian visual menjadi komponen dashboard tanpa mengubah tampilan yang sudah ada.
3. Tambahkan tipe TypeScript dari contoh respons endpoint backend yang sebenarnya.
4. Buat `api-client.ts`, lalu sambungkan `dashboard.service.ts` dan `posts.service.ts`.
5. Gunakan hook untuk menampilkan loading, data kosong, serta pesan error API.
6. Setelah kontrak data lokasi stabil, ganti `complaint-map-placeholder.tsx` dengan komponen peta nyata.

## Catatan API Tahap Pertama

Endpoint yang telah diketahui:

```text
GET /dashboard/summary?days=365
GET /posts?limit=10
```

Sebelum integrasi, simpan satu contoh JSON respons untuk setiap endpoint di dokumen terpisah. Itu akan menjadi sumber kebenaran untuk `*.types.ts` dan `*.mapper.ts`, sehingga frontend tidak perlu menebak bentuk data backend.
