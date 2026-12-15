import type { AspectCategory } from "./aspects.types";

const timestamp = "2026-08-13T07:55:29.980817Z";

// Disalin dari respons asli GET /aspects; dipakai hanya bila API tidak dapat dihubungi.
export const mockAspects: AspectCategory[] = [
  ["waste_pile", "Tumpukan Sampah", "high"],
  ["tps_overload", "TPS Penuh/Overload", "high"],
  ["illegal_dumping", "Pembuangan Sampah Liar", "high"],
  ["burning_waste", "Pembakaran Sampah", "medium"],
  ["river_drain_waste", "Sampah Sungai/Saluran", "high"],
  ["waste_collection", "Pengangkutan Sampah", "medium"],
  ["odor_cleanliness", "Bau/Kebersihan Lingkungan", "medium"],
  ["park_waste", "Sampah di Taman/Ruang Publik", "medium"],
  ["hazardous_waste", "Sampah B3/Limbah Khusus", "high"],
].map(([code, name, default_priority], index) => ({
  id: index + 1,
  code,
  name,
  description: null,
  default_priority,
  active: true,
  created_at: timestamp,
  updated_at: timestamp,
}));
