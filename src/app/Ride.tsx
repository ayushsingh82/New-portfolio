"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Stop = { title: string; sub?: string; when: string; logo?: string; points?: string[] };

// Scroll drives the stagecoach over the bridge, one company per stretch.
// Art: the free "Wayfinder" footer from motionsites.ai.
export default function Ride({ stops }: { stops: Stop[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    let timer = 0;
    const move = () => {
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      el.style.setProperty("--p", String(p));
      setAt(Math.min(stops.length - 1, Math.floor(p * stops.length)));
      el.classList.add("moving");
      clearTimeout(timer);
      timer = window.setTimeout(() => el.classList.remove("moving"), 180);
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", move);
    };
  }, [stops]);

  // Jump to a company by scrolling to its stretch of the road.
  const go = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / stops.length) * (el.offsetHeight - window.innerHeight) });
  };

  return (
    <div className="ride" ref={ref} style={{ height: `${stops.length * 55 + 45}svh` }}>
      <div className="scene">
        <h2>Experience</h2>
        <div className="signs">
          {stops.map((s, i) => (
            <button key={s.title} aria-label={s.title} title={s.title} aria-current={i === at} onClick={() => go(i)}>
              <Image src={s.logo!} alt="" width={34} height={34} unoptimized />
            </button>
          ))}
        </div>
        <div className="ride-box">
          {/* Every job is laid in the same cell, so the box keeps the height of the longest one. */}
          {stops.map((job, i) => (
            <article key={job.title} className={i === at ? "on" : ""} aria-hidden={i !== at}>
              <div className="ride-head">
                <Image src={job.logo!} alt="" width={46} height={46} unoptimized />
                <h3>{job.title}</h3>
                <time>{job.when}</time>
              </div>
              <b className="role"><i aria-hidden="true">→</i> {job.sub}</b>
              {!!job.points?.length && <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </article>
          ))}
        </div>
        <div className="road" aria-hidden="true">
          <div className="coach">
            <span className="dust" />
            <Image src="/ride/coach-ink.jpg" alt="" width={606} height={180} unoptimized />
          </div>
          <div className="bridge" />
        </div>
      </div>
    </div>
  );
}
