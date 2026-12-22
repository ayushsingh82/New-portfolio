"use client";

import { useEffect, useRef, useState } from "react";
import { mountAvatar } from "open-bot-avatar/dom";
import { fluffy } from "open-bot-avatar/materials/fluffy";
import type { AvatarDefinition } from "open-bot-avatar";
import { CHARACTERS } from "./characters";
import { Land, Sky } from "./Scenery";

// Hill scene, characters and cloud bubble from github.com/ayushsingh82/Dystil-Quest.

export function Friend({ name, color, happy }: { name: keyof typeof CHARACTERS; color: string; happy: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const avatar = useRef<ReturnType<typeof mountAvatar> | null>(null);

  useEffect(() => {
    avatar.current = mountAvatar(host.current!, { definition: CHARACTERS[name] as AvatarDefinition, color, followPointer: true, material: fluffy });
    return () => avatar.current?.destroy();
  }, [name, color]);

  useEffect(() => {
    avatar.current?.update({ mood: happy ? "happy" : "neutral" });
  }, [happy]);

  return <div ref={host} className="friend" />;
}

function Drip({ happy }: { happy?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  useEffect(() => {
    function look(e: PointerEvent) {
      const box = svg.current!.getBoundingClientRect();
      const x = Math.tanh((e.clientX - box.left - box.width / 2) / 200) * 7;
      const y = Math.tanh((e.clientY - box.top - box.height / 2) / 200) * 5;
      eyes.current!.style.transform = `translate(${x}px, ${y}px)`;
    }
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, []);
  return (
    <svg ref={svg} className="drip" viewBox="0 0 120 140" aria-hidden="true">
      <path d="M60 6C60 6 14 62 14 92a46 42 0 0 0 92 0C106 62 60 6 60 6Z" fill="#56D59D" stroke="#151616" strokeWidth="4" strokeLinejoin="round" />
      <path d="M32 84q2-16 14-30" fill="none" stroke="#FFFEFA" strokeWidth="6" strokeLinecap="round" />
      <g ref={eyes} fill="#151616">
        <ellipse cx="46" cy="88" rx="5" ry="9" />
        <ellipse cx="74" cy="88" rx="5" ry="9" />
      </g>
      <path d={happy ? "M46 106q14 18 28 0" : "M50 108q10 8 20 0"} fill="none" stroke="#151616" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const cast: [keyof typeof CHARACTERS | "drip", string, string][] = [
  ["owl", "#f07656", "245 merged pull requests in 38 repos, including NEAR, Tether WDK, Canton and Monad."],
  ["ghost", "#2f7cf6", "Privacy on-chain with ZK, FHE and TEE: sealed bids, stealth addresses and private payments."],
  ["drip", "", "I use Claude every day and build MCP servers. These days I’m working on SaaS."],
  ["fox", "#8b5cf6", "Building on blockchain since 2023: Ethereum, Solana, NEAR and Stellar."],
  ["star", "#157252", "20+ hackathon wins, many on agent reputation (ERC-8004) and x402 payments."],
];

export function Walkers() {
  const [at, setAt] = useState<number | null>(null);
  return (
    <section className="hill" aria-label="Facts about me">
      <Sky />
      <h2>Meet the crew</h2>
      <p className="cloud" key={at} role="status">{at === null ? "Tap one of us for a fact." : cast[at][2]}</p>
      <div className="ground">
        <Land />
        {cast.map(([name, color], i) => (
          <button key={name} className={`walker w-${name}`} aria-pressed={at === i} aria-label={`Hear a fact from ${name}`} onClick={() => setAt(i)}>
            {name === "drip" ? <Drip happy={at === i} /> : <Friend name={name} color={color} happy={at === i} />}
          </button>
        ))}
      </div>
    </section>
  );
}
