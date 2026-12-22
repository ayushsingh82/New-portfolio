"use client";

import { geoMercator, geoPath } from "d3-geo";
import { useEffect, useRef } from "react";
import { feature } from "topojson-client";
import atlas from "world-atlas/countries-50m.json";
import { FLIGHT, stops, WAIT } from "./stops";

/* eslint-disable @typescript-eslint/no-explicit-any */
const world = atlas as any;
const land = (feature(world, world.objects.countries) as any).features;
const W = 1000;
const H = 520;
const map = geoMercator().fitExtent([[60, 60], [W - 60, H - 60]], {
  type: "MultiPoint", coordinates: stops.map((s) => [s.lon, s.lat]),
});
const draw = geoPath(map);
const shapes = land.map((f: any) => ({ name: f.properties.name as string, d: draw(f) || "" }));
const points = stops.map((s) => map([s.lon, s.lat])!);

// Curved hop between two stops.
function hop(a: [number, number], b: [number, number]) {
  const lift = Math.min(90, Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.35);
  return `M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - lift} ${b[0]} ${b[1]}`;
}

export default function FlatMap({ at, onArrive }: { at: number; onArrive: (next: number) => void }) {
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const last = useRef(at);
  const arrive = useRef(onArrive);

  useEffect(() => { arrive.current = onArrive; });

  useEffect(() => {
    const line = path.current!;
    const from = last.current;
    last.current = at;
    line.setAttribute("d", hop(points[from], points[at]));
    const length = line.getTotalLength();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    let frame = 0;
    let timer = 0;
    const fly = (now: number) => {
      const raw = still || length === 0 ? 1 : Math.min(1, (now - began) / FLIGHT);
      const t = raw * raw * (3 - 2 * raw);
      const here = length ? line.getPointAtLength(t * length) : { x: points[at][0], y: points[at][1] };
      const next = length ? line.getPointAtLength(Math.min(length, t * length + 2)) : here;
      const prev = length ? line.getPointAtLength(Math.max(0, t * length - 2)) : here;
      const angle = (Math.atan2(next.y - prev.y, next.x - prev.x) * 180) / Math.PI;
      plane.current!.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${length ? angle : 0})`);
      if (raw < 1) frame = requestAnimationFrame(fly);
      else if (!still) timer = window.setTimeout(() => arrive.current((at + 1) % stops.length), WAIT);
    };
    frame = requestAnimationFrame(fly);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [at]);

  return (
    <svg className="flatmap" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map with a plane flying between the countries I have visited">
      {shapes.map((s: { name: string; d: string }, i: number) => (
        <path key={i} d={s.d} className={stops.some((x) => x.land === s.name) ? "been" : "land"} />
      ))}
      <path ref={path} className="route" />
      {points.map(([x, y], i) => (
        <circle key={stops[i].code} cx={x} cy={y} r={i === at ? 8 : 5} className="dot" />
      ))}
      <g ref={plane}>
        {/* Airliner seen from above, nose pointing along the route. */}
        <g transform="scale(1.25)">
          <ellipse className="jet" cx="3" cy="-9" rx="5" ry="2.6" />
          <ellipse className="jet" cx="3" cy="9" rx="5" ry="2.6" />
          <path className="jet" d="M7-2.6-5-24h-4l4 21.4Zm0 5.2L-5 24h-4l4-21.4Z" />
          <path className="jet" d="M-14-2-21-10h-3l3 8Zm0 4-7 8h-3l3-8Z" />
          <path className="jet" d="M23 0q-1-3.200-7-3.200H-18L-25-1v2l7 2.200h34q6 0 7-3.200Z" />
          <path className="glass" d="M17-2.200q3 .6 4 2.200-1 1.600-4 2.200Z" />
          <path className="tail" d="M-15-.8h-9v1.6h9Z" />
        </g>
      </g>
    </svg>
  );
}
