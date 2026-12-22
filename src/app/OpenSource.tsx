"use client";

import Image from "next/image";
import { useState } from "react";
import orgs from "@/data/orgs.json";
import prs from "@/data/prs.json";
import Tear from "./Tear";

const tabs = [
  { name: "AI tools", title: "Fixes inside AI tools", text: "Security, data-loss and reliability fixes in supermemory, webcmd, gradium and json-telemetry.", match: /^(supermemoryai|agentrhq|gradium-ai|5of5)\//, links: ["supermemory", "webcmd", "Gradium", "5of5"] },
  { name: "NEAR", title: "Building the NEAR ecosystem", text: "Product work across NEAR Builders, NEAR DevHub, NEAR and MultiAgency.", match: /^(near|multiagency)/i, links: ["NEAR Builders", "MultiAgency", "NEAR DevHub", "NEAR"] },
  { name: "Wallets", title: "Wallets and payments", text: "Tether’s wallet kit, Canton, Zcash’s Vizor wallet and CreditRails.", match: /^(tetherto|canton-network|chainapsis|CreditRails|KeeperHub)\//, links: ["Tether", "Canton", "Keplr", "CreditRails"] },
  { name: "Infra", title: "Chains and infrastructure", text: "Indexers, networking and tooling for Monad, Zcash, The Graph and DoubleZero.", match: /^(monad|ShieldedLabs|graphprotocol|malbeclabs)/, links: ["Monad", "Shielded Labs", "The Graph", "DoubleZero"] },
];

const months = [...new Set(prs.map((p) => p.d.slice(0, 7)))].sort().slice(-7);
const label = (m: string) => new Date(`${m}-15`).toLocaleString("en-US", { month: "short" });

export default function OpenSource() {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const tab = tabs[at];
  const mine = prs.filter((p) => tab.match.test(p.repo));
  const bars = months.map((m) => mine.filter((p) => p.d.startsWith(m)).length);
  const max = Math.max(1, ...bars);

  return (
    <section id="open-source" className="sheet">
      <div className="sky">
        <Tear />
        <div className="over">
          <h2>{prs.length} merged pull requests</h2>
        </div>
        <small>Move to tear the sky</small>
      </div>

      <div className="strip" aria-label="Organisations that merged my work">
        <ul>
          {[...orgs, ...orgs].map((o, i) => (
            <li key={i} aria-hidden={i >= orgs.length}>
              <a href={o.url} tabIndex={i >= orgs.length ? -1 : 0}>
                <Image src={o.logo} alt="" width={30} height={30} />
                {o.name}<em>{o.count}</em>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="features">
        <div>
          <div className="tabs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {tabs.map((t, i) => (
              <button key={t.name} aria-pressed={i === at} onClick={() => { setAt(i); setAuto(false); }}>
                {t.name}
                {i === at && auto && <i style={{ animationPlayState: paused ? "paused" : "running" }} onAnimationEnd={() => setAt((at + 1) % tabs.length)} />}
              </button>
            ))}
          </div>
          <div className="swap" key={at}>
            <h3>{tab.title}</h3>
            <p>{tab.text}</p>
          </div>
          <ul className="four">
            {tab.links.map((name) => {
              const o = orgs.find((x) => x.name.startsWith(name))!;
              return (
                <li key={name}>
                  <a href={o.url}>
                    <Image src={o.logo} alt="" width={28} height={28} />
                    <b>{o.name}</b>
                    <span>{o.count} merged</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="art">
          <Image src="/tpl/paint.webp" alt="" fill sizes="(max-width: 860px) 100vw, 45vw" />
          <figure>
            <figcaption>{mine.length} merged · {tab.name}</figcaption>
            <div>
              {bars.map((n, i) => (
                <span key={months[i]} title={`${n} in ${label(months[i])}`}>
                  <i className={n === max ? "top" : ""} style={{ height: `${Math.max((n / max) * 100, 3)}%`, transitionDelay: `${i * 45}ms` }} />
                  {label(months[i])}
                </span>
              ))}
            </div>
          </figure>
        </div>
      </div>

      <div id="freshroles" className="night">
        <Tear night />
        <div className="over">
          <h2>FreshRoles<br />139,000+ jobs</h2>
          <p>A job search I built, so you can apply before everyone else.</p>
          <form action="https://www.freshroles.in/" target="_blank">
            <input name="q" aria-label="Search FreshRoles" placeholder="Search title, team or location" />
            <button type="submit">Search jobs</button>
          </form>
        </div>
      </div>
    </section>
  );
}
