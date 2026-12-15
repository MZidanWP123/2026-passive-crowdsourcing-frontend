import type { MapPoint } from "./dashboard.types";

export const PRIORITIES = ["high", "medium", "low"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const NO_DISTRICT = "Kecamatan tidak diketahui";

/** Satu titik di peta. Beberapa unggahan bisa berbagi koordinat yang sama (mis. titik tengah kelurahan). */
export type MapSpot = {
  key: string;
  latitude: number;
  longitude: number;
  district: string;
  priority: Priority;
  isApproximate: boolean;
  points: MapPoint[];
};

export type DistrictSummary = {
  name: string;
  points: MapPoint[];
  priority: Priority;
  aspects: { name: string; count: number }[];
};

export function toPriority(value: string): Priority {
  const key = value.toLowerCase();
  return key === "high" || key === "medium" ? key : "low";
}

function highestPriority(points: MapPoint[]): Priority {
  const levels = points.map((point) => toPriority(point.priority_level));
  return PRIORITIES.find((priority) => levels.includes(priority)) ?? "low";
}

function groupBy(points: MapPoint[], getKey: (point: MapPoint) => string) {
  const groups = new Map<string, MapPoint[]>();
  for (const point of points) {
    const key = getKey(point);
    const group = groups.get(key);
    if (group) group.push(point);
    else groups.set(key, [point]);
  }
  return [...groups];
}

export function districtOf(point: MapPoint) {
  return point.district ?? NO_DISTRICT;
}

export function spotKeyOf(point: MapPoint) {
  return `${point.latitude},${point.longitude}`;
}

export function groupSpots(points: MapPoint[]): MapSpot[] {
  return groupBy(points, spotKeyOf).map(([key, items]) => ({
    key,
    latitude: items[0].latitude,
    longitude: items[0].longitude,
    district: districtOf(items[0]),
    priority: highestPriority(items),
    isApproximate: items.every((point) => point.is_approximate),
    points: items,
  }));
}

/** Ringkasan per kecamatan, dari unggahan terbanyak. */
export function summarizeDistricts(points: MapPoint[]): DistrictSummary[] {
  return groupBy(points, districtOf)
    .map(([name, items]) => ({
      name,
      points: items,
      priority: highestPriority(items),
      aspects: groupBy(items, (point) => point.aspect_name ?? "Belum diklasifikasi")
        .map(([aspect, group]) => ({ name: aspect, count: group.length }))
        .sort((a, b) => b.count - a.count),
    }))
    .sort((a, b) => b.points.length - a.points.length || a.name.localeCompare(b.name));
}
