"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import calendar from "@/data/calendar.json";

const steps = [
  ["Explore", "Read the codebase and open issues to find what hurts users."],
  ["Build", "Ship a small, focused change with tests."],
  ["Merge", "Answer review and fix what comes up until it lands."],
  ["Share", "Write it up so other developers can use it."],
];

export default function About() {
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(0);
  const [day, setDay] = useState("Hover a day");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % steps.length), held ? 6000 : 2400);
    return () => clearTimeout(id);
  }, [step, held]);

  return (
    <section id="about" className="maya">
      <div className="inner">
        <header>
          <Image src="/me.png" alt="Ayush Singh" width={145} height={145} unoptimized />
          <div>
            <h2>I work on MCP servers, integrations, smart contracts, SDKs and developer tools.</h2>
          </div>
        </header>
        <div className="cards">
          <article className="card wide">
            <span className="chip">GitHub</span>
            <h3>{calendar.total.toLocaleString("en-US")} contributions in the last year</h3>
            <div className="scroll">
              <div className="weeks" role="img" aria-label="GitHub contribution graph">
                {calendar.weeks.map((week, w) => (
                  <div key={w}>
                    {week.map(([date, count, level]) => (
                      <i key={date} className={`l${level}`} onMouseEnter={() => setDay(`${date}: ${count}`)} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <small>{day}</small>
          </article>
          <article className="card">
            <span className="chip">How I work</span>
            <div className="step" key={step}>
              <h3>0{step + 1} {steps[step][0]}</h3>
              <p>{steps[step][1]}</p>
            </div>
            <div className="seg">
              <i style={{ translate: `${step * 100}% 0` }} />
              {steps.map(([name], i) => (
                <button key={name} aria-pressed={i === step} aria-label={name} onClick={() => { setStep(i); setHeld((h) => h + 1); }}>
                  Step 0{i + 1}
                </button>
              ))}
            </div>
          </article>
          <article className="card">
            <span className="chip">What I’m building</span>
            <h3>FreshRoles</h3>
            <p>A job search with 139,000+ open roles.</p>
            <a className="peek" href="#freshroles">
              <Image src="/projects/freshroles.jpg" alt="FreshRoles home page" width={700} height={438} />
            </a>
          </article>
          <article className="card wide uses">
            <span className="chip">Daily tools</span>
            <div className="logos">
              <Image src="/logos/claude.svg" alt="Claude" width={56} height={56} unoptimized />
              <Image src="/logos/modelcontextprotocol.svg" alt="Model Context Protocol" width={56} height={56} unoptimized />
            </div>
            <h3>I use Claude extensively, and a lot of MCP servers.</h3>
            <p>Claude is part of how I build every day. I also write MCP servers, including BagsMCP, Pacifica-MCP and Stellar-MCP.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
