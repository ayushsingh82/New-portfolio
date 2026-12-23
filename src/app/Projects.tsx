"use client";

import Image from "next/image";
import { GitHubIcon, SiteIcon } from "./Icons";
import { useState } from "react";
import projects from "@/data/projects.json";

const groups = ["Featured", "Payments", "Cross-chain", "MCP", "Privacy", "Analytics", "DeFi", "Stablecoin", "AI apps", "All"];
const featured = ["FreshRoles", "Sourcefolio", "CoMargin", "Confide", "AgentBazaar", "NeXchange", "AshWallet", "ZeroGate"];

export default function Projects() {
  const [group, setGroup] = useState(groups[0]);
  const shown =
    group === "Featured" ? featured.map((n) => projects.find((p) => p.name === n)!)
    : group === "All" ? projects
    : projects.filter((p) => p.group === group || p.tags?.includes(group));

  return (
    <section id="projects" className="work">
      <div className="inner">
        <h2>Projects</h2>
        <p className="lead">The projects from my GitHub profile, plus FreshRoles.</p>
        <div className="filters">
          {groups.map((g) => (
            <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
        <ul>
          {shown.map((p, i) => (
            <li key={p.name} className={`card${i < 2 ? " big" : ""}`}>
              <span className="chip">{p.group}</span>
              {p.tags?.map((t) => <span key={t} className="chip">{t}</span>)}
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="links">
                {p.live && <a href={p.live} aria-label={`${p.name} website`} title="Website"><SiteIcon /></a>}
                {p.repo && <a href={p.repo} aria-label={`${p.name} on GitHub`} title="GitHub"><GitHubIcon /></a>}
              </div>
              <a className="shot" href={p.live || p.repo} tabIndex={-1} aria-hidden="true">
                {p.image ? (
                  <Image src={p.image} alt="" width={1200} height={750} />
                ) : (
                  <span>
                    {p.group === "MCP" && <Image src="/logos/modelcontextprotocol.svg" alt="" width={44} height={44} unoptimized />}
                    {p.name}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
