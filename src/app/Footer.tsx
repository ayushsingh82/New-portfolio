"use client";

import { useEffect, useRef } from "react";
import gaze from "@/data/gaze-frames.json";

const TAU = Math.PI * 2;

function timeFor(angle: number) {
  const target = (angle % TAU + TAU) % TAU;
  let best = gaze[0];
  let near = Infinity;
  for (const row of gaze) {
    const d = Math.abs(target - row[0]);
    const distance = Math.min(d, TAU - d);
    if (distance < near) [best, near] = [row, distance];
  }
  return best[1] + 1 / 240;
}

// Scrubs the video so the character looks at the cursor.
function FooterBackground() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const mobile = window.matchMedia("(max-width: 700px)");
    let frame = 0;
    let wanted = 0;
    const seek = () => {
      frame = 0;
      if (mobile.matches || video.readyState < 2 || video.seeking) return;
      if (Math.abs(video.currentTime - wanted) > 1 / 48) video.currentTime = Math.min(wanted, video.duration - 1 / 24);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(seek); };
    const move = (e: PointerEvent) => {
      if (mobile.matches) return;
      const rect = video.getBoundingClientRect();
      const scale = Math.max(rect.width / 1920, rect.height / 1080);
      const dx = e.clientX - (rect.left + rect.width / 2 - 12 * scale);
      const dy = e.clientY - (rect.top + rect.height / 2 - 122 * scale);
      if (Math.hypot(dx, dy) > 8) {
        wanted = timeFor(Math.atan2(dy, dx));
        schedule();
      }
    };
    const mode = () => {
      video.loop = mobile.matches;
      if (mobile.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) void video.play().catch(() => {});
      else video.pause();
    };
    video.addEventListener("seeked", schedule);
    video.addEventListener("loadeddata", mode);
    mobile.addEventListener("change", mode);
    window.addEventListener("pointermove", move, { passive: true });
    if (video.readyState >= 2) mode();
    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener("seeked", schedule);
      video.removeEventListener("loadeddata", mode);
      mobile.removeEventListener("change", mode);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className="footer-background" aria-hidden="true">
      <video ref={ref} muted playsInline preload="auto" src="/footer-scrub.mp4" />
    </div>
  );
}

const icons = [
  ["X: @greatayush1960", "https://x.com/greatayush1960", "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"],
  ["Telegram: @Insane_45678", "https://t.me/Insane_45678", "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"],
  ["LinkedIn", "https://www.linkedin.com/in/ayush-singh-02b978248/", "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.500h3.8v1.6h.05c.53-.95 1.83-1.95 3.75-1.95 4 0 4.4 2.5 4.4 5.800V21h-4v-5.3c0-1.300-.03-2.900-1.85-2.900-1.850 0-2.150 1.350-2.150 2.800V21h-4z"],
  ["Instagram", "https://www.instagram.com/letayushtravel/", "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17.300 5.600a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200z"],
  ["GitHub", "https://github.com/ayushsingh82", "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"],
];

const sections = [
  ["About", "#about", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"],
  ["Experience", "#experience", "M4 8h16v12H4zM9 8V4h6v4M4 13h16"],
  ["Open source", "#open-source", "M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm0 0v8m0 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm12 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm0 0v-5a5 5 0 0 0-5-5h-2"],
  ["Projects", "#projects", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  ["Travel", "#travel", "M21 3 3 10.500l7 3 3 7.500zM10 13.500 21 3"],
];

export default function Footer() {
  return (
    <footer id="contact" className="footer" aria-label="Footer">
      <div className="foot-grid">
        <div className="jobs">
          <span className="tag">have a fresh idea?</span>
          <span className="headline">Let’s build<br />something together</span>
          <nav className="footer-nav" aria-label="Footer links">
            {sections.map(([label, href, path]) => (
              <a key={href} href={href} aria-label={label} title={label}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
              </a>
            ))}
          </nav>
        </div>
        <div className="mid">
          <FooterBackground />
        </div>
        <div className="contact">
          <span className="tag">say hey</span>
          <span className="headline">Bring me your idea</span>
          <p className="note">Agents, MCP servers, payments or developer relations.</p>
          <div className="socials">
          {icons.map(([label, href, path]) => (
            <a key={label} href={href} aria-label={label}>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg>
            </a>
          ))}
          <a href="mailto:ayushsinghmi711@gmail.com" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 7 9 6.5L21 7" />
            </svg>
          </a>
        </div>
        </div>
      </div>
    </footer>
  );
}
