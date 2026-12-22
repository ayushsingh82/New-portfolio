"use client";

import Image from "next/image";
import { useState } from "react";
import FlatMap from "./FlatMap";
import Globe from "./Globe";
import Follow from "./Follow";
import { stops } from "./stops";

const options = [
  ["night", "Night globe", "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"],
  ["satellite", "Satellite globe", "M13 7 9 3 5 7l4 4M17 11l4 4-4 4-4-4M8 12l4 4 6-6-4-4ZM3 21a6 6 0 0 0-1-5M7 21A10 10 0 0 0 2 12"],
  ["flat", "Flat route map", "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14"],
];

function Icon({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

export default function Countries() {
  const [option, setOption] = useState("night");
  const [at, setAt] = useState(0);
  const [zoom, setZoom] = useState(1);
  const stop = stops[at];

  return (
    <div className="countries">
      <Follow />
      <div className={`sky-box look-${option}`}>
        {option === "flat" ? <FlatMap at={at} onArrive={setAt} /> : <Globe at={at} onArrive={setAt} satellite={option === "satellite"} zoom={zoom} />}
        <div className="controls">
          {option !== "flat" && (
            <div>
              <button aria-label="Zoom in" title="Zoom in" onClick={() => setZoom((z) => Math.max(0.55, z * 0.82))}><Icon d="M12 5v14M5 12h14" /></button>
              <button aria-label="Zoom out" title="Zoom out" onClick={() => setZoom((z) => Math.min(1.5, z * 1.22))}><Icon d="M5 12h14" /></button>
            </div>
          )}
          <div role="group" aria-label="Map options">
            {options.map(([id, label, d]) => (
              <button key={id} aria-label={label} title={label} aria-pressed={id === option} onClick={() => setOption(id)}><Icon d={d} /></button>
            ))}
          </div>
        </div>
        <figure>
          <Image key={stop.code} src={`/places/${stop.code}.jpg`} alt={stop.name} width={400} height={300} />
        </figure>
      </div>
      <div className="stops">
        {stops.map((s, i) => (
          <button key={s.code} aria-pressed={i === at} onClick={() => setAt(i)}>
            <Image src={`/flags/${s.code}.svg`} alt="" width={28} height={19} unoptimized />
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
