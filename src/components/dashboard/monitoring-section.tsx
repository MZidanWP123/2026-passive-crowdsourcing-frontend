"use client";

import { useMemo, useState } from "react";
import type { DashboardFilters as Filters, MapPointsResponse } from "@/features/dashboard/dashboard.types";
import { groupSpots, PRIORITIES, spotKeyOf, summarizeDistricts, toPriority, type MapSpot, type Priority } from "@/features/dashboard/map.utils";
import { formatPriority } from "@/lib/formatters";
import { AreaDetailPanel } from "./area-detail-panel";
import { ComplaintMap } from "./complaint-map";
import { DashboardFilters } from "./dashboard-filters";

type MonitoringSectionProps = {
  filters: Filters;
  platforms: string[];
  aspects: { code: string; name: string }[];
  /** null bila data peta gagal dimuat. */
  map: MapPointsResponse | null;
};

type Selection = { district: string; spotKey: string | null };

/** Filter, peta, dan detail area berbagi state filter aspek/prioritas serta area terpilih. */
export function MonitoringSection({ filters, platforms, aspects, map }: MonitoringSectionProps) {
  const [aspect, setAspect] = useState<string | null>(null);
  const [priorities, setPriorities] = useState<Priority[]>([...PRIORITIES]);
  const [selection, setSelection] = useState<Selection | null>(null);

  const points = useMemo(
    () => (map?.points ?? []).filter((point) => (!aspect || point.aspect_code === aspect) && priorities.includes(toPriority(point.priority_level))),
    [map, aspect, priorities],
  );
  const spots = useMemo(() => groupSpots(points), [points]);
  const districts = useMemo(() => summarizeDistricts(points), [points]);

  // Pilihan lama bisa hilang setelah filter berubah; kembali ke kecamatan teratas.
  const district = districts.find((item) => item.name === selection?.district) ?? districts[0] ?? null;
  const spotPoints = district && selection?.spotKey ? district.points.filter((point) => spotKeyOf(point) === selection.spotKey) : [];
  const spotKey = spotPoints.length > 0 ? selection?.spotKey ?? null : null;

  const togglePriority = (value: Priority) =>
    setPriorities((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));
  const [selectSpot] = useState(() => (spot: MapSpot) => setSelection({ district: spot.district, spotKey: spot.key }));

  return (
    <section className="monitoring-grid">
      <DashboardFilters
        filters={filters}
        platforms={platforms}
        aspects={aspects}
        aspect={aspect}
        onAspectChange={setAspect}
        priorities={priorities}
        onPriorityToggle={togglePriority}
      />

      <section className="panel map-panel">
        <div className="map-heading">
          <div>
            <h2>Peta Persebaran Keluhan</h2>
            <p>{map ? describeCoverage(map, points.length) : "Data peta tidak tersedia."}</p>
          </div>
        </div>
        <div className="map-canvas">
          <ComplaintMap spots={spots} selectedDistrict={district?.name ?? null} selectedSpotKey={spotKey} onSelectSpot={selectSpot} />
          {points.length === 0 && (
            <p className="map-message" role="status">
              {!map ? "Gagal memuat titik peta dari API." : map.points.length === 0 ? "Belum ada unggahan berkoordinat pada periode ini." : "Tidak ada unggahan yang cocok dengan filter."}
            </p>
          )}
        </div>
        <ul className="map-key" aria-label="Keterangan peta">
          {PRIORITIES.map((priority) => (
            <li key={priority}><i className={`dot-${priority}`} /> {formatPriority(priority)}</li>
          ))}
          <li><i className="dot-approximate" /> Lokasi perkiraan</li>
        </ul>
        {districts.length > 0 && (
          <div className="district-list">
            <p>Kecamatan</p>
            <div>
              {districts.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item.name === district?.name}
                  onClick={() => setSelection({ district: item.name, spotKey: null })}
                >
                  {item.name} <b>{item.points.length}</b>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <AreaDetailPanel
        district={district}
        spotPoints={spotPoints}
        onClearSpot={() => district && setSelection({ district: district.name, spotKey: null })}
      />
    </section>
  );
}

function describeCoverage(map: MapPointsResponse, shown: number) {
  const total = map.points.length + map.without_location_count;
  const filtered = shown < map.points.length ? `${shown} unggahan cocok dengan filter. ` : "";
  return `${filtered}${map.points.length} dari ${total} unggahan punya koordinat: ${map.exact_count} tepat, ${map.approximate_count} perkiraan.`;
}
