"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// The top of the tower inside the 1920x1080 hero video.
const ROOF = { x: 0.23, y: 0.175 };

// Claude floats down onto the building. Scroll, or drag it, and it boosts.
export default function Parachute() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const hero = el.parentElement!;
    const video = hero.querySelector("video")!;
    let held: { x: number; y: number } | null = null;
    let drag = { x: 0, y: 0 };
    let timer = 0;

    const place = () => {
      const box = video.getBoundingClientRect();
      const top = box.top - hero.getBoundingClientRect().top;
      const scale = Math.max(box.width / 1920, box.height / 1080);
      const alignX = parseFloat(getComputedStyle(video).objectPosition) / 100;
      el.style.left = `${(box.width - 1920 * scale) * alignX + ROOF.x * 1920 * scale}px`;
      el.style.top = `${top + ROOF.y * 1080 * scale}px`;
    };
    const move = () => {
      const scrolled = Math.max(0, window.scrollY);
      const p = Math.min(scrolled / 500, 1);
      const x = drag.x + p * Math.min(window.innerWidth * 0.45, 520);
      const y = drag.y + Math.min(scrolled, 700) * 0.75;
      el.style.translate = `${x}px ${y}px`;
      el.classList.toggle("boost", p > 0.04 || held !== null);
    };
    const down = (e: PointerEvent) => {
      held = { x: e.clientX - drag.x, y: e.clientY - drag.y };
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
      move();
    };
    const drift = (e: PointerEvent) => {
      if (!held) return;
      drag = { x: e.clientX - held.x, y: e.clientY - held.y };
      move();
    };
    // Let go and it boosts back to the roof.
    const up = () => {
      if (!held) return;
      held = null;
      drag = { x: 0, y: 0 };
      el.classList.remove("dragging");
      move();
      el.classList.add("boost");
      clearTimeout(timer);
      timer = window.setTimeout(move, 900);
    };

    place();
    move();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", move, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", drift);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", move);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", drift);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={ref} className="chute" aria-hidden="true">
      <div className="rig">
        <span className="bubble">Thinking…</span>
        <svg className="canopy" viewBox="0 0 120 96" fill="none" stroke="#1e1c1a" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M6 44C8 18 31 4 60 4s52 14 54 40c-9-8-18-8-27 0-9-8-18-8-27 0-9-8-18-8-27 0-9-8-18-8-27 0Z" fill="#f0eee6" />
          <path d="M33 44C35 20 46 6 60 4c14 2 25 16 27 40-9-8-18-8-27 0-9-8-18-8-27 0Z" fill="#d97757" />
          <path d="M6 44l48 50M33 44l23 50M60 44v50M87 44 64 94M114 44 66 94" strokeWidth="1.2" />
        </svg>
        <Image className="spark" src="/logos/claude.svg" alt="" width={40} height={40} unoptimized draggable={false} />
        <span className="flame" />
      </div>
    </div>
  );
}
