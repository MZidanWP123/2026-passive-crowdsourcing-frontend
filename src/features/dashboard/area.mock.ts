// DUMMY sementara: belum ada endpoint detail area/kecamatan (ringkasan + aspek per area)
// maupun koordinat/GeoJSON untuk peta. Ganti saat API lokasi tersedia.

export type AreaPriority = "high" | "medium" | "low";

export type AreaDetail = {
  name: string;
  posts: number;
  priority: AreaPriority;
  aspects: string[];
  summary: string;
  source: { title: string; location: string };
};

export const mockAreas: AreaDetail[] = [
  { name: "Kenjeran", posts: 18, priority: "high", aspects: ["TPS Penuh/Overload", "Pembuangan Sampah Liar", "Sampah Sungai/Saluran"], summary: "Keluhan di area ini didominasi TPS penuh dan sampah liar dekat fasilitas umum.", source: { title: "Threads - @warga_surabaya", location: "Jl. sekitar pasar, perlu verifikasi" } },
  { name: "Bulak", posts: 15, priority: "medium", aspects: ["Tumpukan Sampah", "Bau/Kebersihan Lingkungan"], summary: "Keluhan banyak muncul di sekitar jalur permukiman dan titik pembuangan yang belum terangkut.", source: { title: "X - @sby_berbagi", location: "Tepi jalan permukiman" } },
  { name: "Wonocolo", posts: 13, priority: "low", aspects: ["Sampah Sungai/Saluran", "Pengangkutan Sampah"], summary: "Unggahan menyoroti sampah yang menyumbat saluran dan jadwal pengangkutan yang tidak merata.", source: { title: "Instagram", location: "Saluran air permukiman" } },
];
