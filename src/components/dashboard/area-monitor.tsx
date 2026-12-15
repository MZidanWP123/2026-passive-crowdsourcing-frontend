"use client";

import { useState } from "react";
import { mockAreas } from "@/features/dashboard/area.mock";
import { formatPriority } from "@/lib/formatters";

// DUMMY: peta & detail area masih memakai data contoh sampai API lokasi/GeoJSON tersedia.
// Posisi bentuk area/pin di peta mengikuti urutan mockAreas.
const mapShapes = [
  { area: "area-b", pin: "pin-b", label: "label-b" },
  { area: "area-a", pin: "pin-a", label: "label-a" },
  { area: "area-c", pin: "pin-c", label: "label-c" },
];

export function AreaMonitor() {
  const [selectedName, setSelectedName] = useState(mockAreas[0].name);
  const area = mockAreas.find((item) => item.name === selectedName) ?? mockAreas[0];

  return (
    <>
      <section className="panel map-panel">
        <div className="map-heading">
          <div>
            <h2>Peta Persebaran Keluhan</h2>
            <p>Area berwarna menunjukkan prioritas berdasarkan jumlah dan frekuensi unggahan.</p>
          </div>
          <span className="sample-badge">Data contoh</span>
        </div>
        <div className="map-canvas">
          {mockAreas.map((item, index) => (
            <button key={`area-${item.name}`} type="button" aria-label={item.name} onClick={() => setSelectedName(item.name)} className={`map-area ${mapShapes[index].area}`} />
          ))}
          <button type="button" aria-hidden tabIndex={-1} onClick={() => setSelectedName(mockAreas[1].name)} className="map-area area-d" />
          {mockAreas.map((item, index) => (
            <button key={`pin-${item.name}`} type="button" aria-label={`Pilih ${item.name}`} onClick={() => setSelectedName(item.name)} className={`pin ${mapShapes[index].pin}`}>
              ●
            </button>
          ))}
          {mockAreas.map((item, index) => (
            <span key={`label-${item.name}`} className={`map-label ${mapShapes[index].label}`}>
              {item.name}
            </span>
          ))}
        </div>
        <div className="area-list">
          <p>Kecamatan dominan</p>
          {mockAreas.map((item, index) => (
            <button key={item.name} type="button" className={selectedName === item.name ? "selected-area" : ""} onClick={() => setSelectedName(item.name)}>
              <span>0{index + 1}</span>
              <b>{item.name}</b>
              <em>{item.posts} unggahan</em>
            </button>
          ))}
        </div>
      </section>

      <aside className="panel detail-panel">
        <div className="panel-heading">
          <h2>Detail Area</h2>
          <span className="sample-badge">Data contoh</span>
        </div>
        <div className="area-status">
          <div>
            <strong>{area.name}</strong>
            <p>{area.posts} unggahan relevan</p>
          </div>
          <span className={area.priority}>{formatPriority(area.priority)}</span>
        </div>
        <div className="detail-section">
          <h3>Aspek dominan</h3>
          <div className="tag-list">
            {area.aspects.map((aspect) => (
              <span key={aspect}>{aspect}</span>
            ))}
          </div>
        </div>
        <div className="detail-section">
          <h3>Ringkasan area</h3>
          <p className="area-summary">{area.summary}</p>
        </div>
        <div className="detail-section">
          <h3>Sumber unggahan</h3>
          <div className="source-card">
            <strong>{area.source.title}</strong>
            <span>{area.source.location}</span>
          </div>
        </div>
      </aside>
    </>
  );
}
