"use client";

import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapSpot, Priority } from "@/features/dashboard/map.utils";

const SURABAYA_CENTER: [number, number] = [-7.2756, 112.7126];
const PRIORITY_COLORS: Record<Priority, string> = { high: "#d33e37", medium: "#eaa900", low: "#09ae86" };

type MapContext = { L: typeof Leaflet; map: Leaflet.Map };

type ComplaintMapProps = {
  spots: MapSpot[];
  selectedDistrict: string | null;
  selectedSpotKey: string | null;
  onSelectSpot: (spot: MapSpot) => void;
};

/** Pakai textContent, bukan string HTML: lokasi berasal dari teks media sosial yang tidak tepercaya. */
function createTooltip(spot: MapSpot) {
  const root = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = spot.points[0].extracted_location ?? spot.district;
  const note = document.createElement("div");
  note.textContent = `${spot.points.length} unggahan${spot.isApproximate ? " · lokasi perkiraan" : ""}`;
  root.append(title, note);
  return root;
}

export function ComplaintMap({ spots, selectedDistrict, selectedSpotKey, onSelectSpot }: ComplaintMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [context, setContext] = useState<MapContext | null>(null);

  // Leaflet mengakses `window`, jadi baru dimuat di browser.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let map: Leaflet.Map | null = null;
    const observer = new ResizeObserver(() => map?.invalidateSize());

    import("leaflet").then((L) => {
      if (cancelled) return;
      // Zoom lewat roda mouse dimatikan agar tidak membajak scroll halaman.
      map = L.map(container, { scrollWheelZoom: false }).setView(SURABAYA_CENTER, 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      observer.observe(container);
      setContext({ L, map });
    });

    return () => {
      cancelled = true;
      observer.disconnect();
      map?.remove();
      setContext(null);
    };
  }, []);

  // Paskan tampilan hanya saat datanya berubah, bukan setiap kali titik dipilih.
  useEffect(() => {
    if (!context || spots.length === 0) return;
    const bounds = context.L.latLngBounds(spots.map((spot) => [spot.latitude, spot.longitude]));
    context.map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
  }, [context, spots]);

  useEffect(() => {
    if (!context) return;
    const { L, map } = context;
    const layer = L.layerGroup().addTo(map);

    for (const spot of spots) {
      const isSelected = spot.key === selectedSpotKey;
      const inDistrict = spot.district === selectedDistrict;
      const color = PRIORITY_COLORS[spot.priority];

      L.circleMarker([spot.latitude, spot.longitude], {
        radius: Math.min(7 + spot.points.length * 2, 18),
        color: isSelected || inDistrict ? "#104f3e" : color,
        weight: isSelected ? 4 : 2,
        dashArray: spot.isApproximate ? "4 3" : undefined,
        fillColor: color,
        fillOpacity: spot.isApproximate ? 0.35 : 0.85,
      })
        .bindTooltip(createTooltip(spot))
        .on("click", () => onSelectSpot(spot))
        .addTo(layer);
    }

    return () => {
      layer.remove();
    };
  }, [context, spots, selectedDistrict, selectedSpotKey, onSelectSpot]);

  return <div ref={containerRef} className="map-leaflet" role="region" aria-label="Peta persebaran keluhan" />;
}
