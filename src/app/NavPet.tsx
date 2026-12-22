"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Friend } from "./Dystil";
import s from "./NavPet.module.css";

type Pet = "chute" | "bunch" | "prop" | "fly" | "boo";

function Art({ kind }: { kind: Pet }) {
  if (kind === "chute") return (
    <>
      <Image src="/logos/claude.svg" alt="" width={32} height={32} unoptimized />
      <svg viewBox="0 0 40 26"><path d="M2 16C2 -2 38 -2 38 16Q29 11 20 16Q11 11 2 16Z" fill="#d97757" /><path d="M2 16 17 26M38 16 23 26M20 16v10" stroke="#191919" fill="none" /></svg>
    </>
  );
  if (kind === "bunch") return (
    <>
      <Friend name="fox" color="#f07656" happy />
      <svg viewBox="0 0 40 26">
        {[[10, "#2f7cf6"], [30, "#157252"], [20, "#ee6a1f"]].map(([x, c]) => (
          <g key={x}><ellipse cx={x} cy="9" rx="8" ry="9" fill={String(c)} /><path d={`M${x} 18 20 26`} stroke="#191919" fill="none" /></g>
        ))}
      </svg>
    </>
  );
  if (kind === "prop") return (
    <>
      <Friend name="star" color="#e8a317" happy />
      <svg viewBox="0 0 40 26"><ellipse className={s.blade} cx="20" cy="18" rx="17" ry="3" fill="#ee6a1f" /><path d="M20 18v8" stroke="#191919" strokeWidth="2" /></svg>
    </>
  );
  return <Friend name="ghost" color={kind === "fly" ? "#ee6a1f" : "#8b5cf6"} happy />;
}

// One per section, top to bottom: hero (none), demo, about (the yellow star), then the rest take turns.
const order = [null, "bunch", "prop", "fly", "boo", "chute", "bunch", "fly", "boo", "chute"] as const;

export default function NavPet() {
  const [at, setAt] = useState(0);

  useEffect(() => {
    // The section under the upper part of the screen picks the mascot.
    const update = () => {
      const sections = document.querySelectorAll("main > section, footer");
      let current = 0;
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = i;
      });
      setAt(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const kind = order[at] ?? null;
  return (
    <div className={s.pet} data-pet={kind ?? "none"} aria-hidden="true">
      {kind && <span key={kind} className={s[kind]}><Art kind={kind} /></span>}
    </div>
  );
}
