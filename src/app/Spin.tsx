"use client";

import { useState } from "react";
import { Friend } from "./Dystil";

// Modelled on the demo in github.com/ayushsingh82/Dystil-Quest.
const scenes = [
  { face: "owl", color: "#f07656", name: "MCP server", who: "Agent tools", seen: "You want Claude and other agents to use your product.", question: "What should the agent do first?", choices: ["Read your data", "Take an action"], result: "Start with a small MCP server: a few well-described tools, clear errors, and a check before anything that changes data.", proof: ["BagsMCP: 22 Bags APIs as tools", "Pacifica-MCP: market signals", "Stellar-MCP: my first, Mar 2025"] },
  { face: "fox", color: "#8b5cf6", name: "Agentic payments", who: "x402", seen: "You want agents to pay per call without handing them the whole wallet.", question: "Which matters more?", choices: ["Fast repeat payments", "Hard spending limits"], result: "Use x402 sessions: sign once, settle many, with limits enforced on-chain.", proof: ["x402 sessions on Stellar", "IncoPay: private sessions on Solana", "AgentBazaar: pay-per-call agents"] },
  { face: "ghost", color: "#2f7cf6", name: "Privacy", who: "ZK, FHE, TEE", seen: "Something on-chain is visible that should not be.", question: "What needs to stay private?", choices: ["Who paid", "What was bid"], result: "Keep the secret off the public record and prove the rest: shielded pools or stealth addresses for payments, commitments for bids.", proof: ["ZeroGate: private x402 payments", "SilentBid: sealed-bid launches", "Confide: AI inside a TEE"] },
  { face: "star", color: "#e8a317", name: "Developer relations", who: "DevRel", seen: "Developers try your product once and do not come back.", question: "Where do they drop off?", choices: ["Getting started", "Building something real"], result: "Fix the first hour: one working example, a short tutorial, then content that shows a real build.", proof: ["NEAR: DevRel, 2025", "Router Protocol: workshops"] },
  { face: "cloud", color: "#157252", name: "Open-source fix", who: "Pull requests", seen: "Issues pile up and users hit the same bugs.", question: "What hurts most?", choices: ["Security or data loss", "Setup and docs"], result: "Send one small, tested pull request for the worst issue first, then work down the list.", proof: ["supermemory: command-injection fix", "codex-supermemory: data-loss fix", "245 merged pull requests"] },
] as const;

export default function Spin() {
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState("");
  const s = scenes[at];
  const open = (i: number) => { setAt(i); setAnswer(""); };
  const mail = `mailto:ayushsinghmi711@gmail.com?subject=${encodeURIComponent(s.name)}&body=${encodeURIComponent(`${s.question} ${answer}`)}`;

  return (
    <section id="spin" className="spin-wrap">
      <h2>Take me for a spin</h2>
      <p className="lead">Pick some work, answer one question, and see how I would start.</p>
      <div className="spin">
        <div className="spin-window">
          <div className="spin-list">
            {scenes.map((x, i) => (
              <button key={x.name} aria-current={i === at} onClick={() => open(i)}>
                <Friend name={x.face} color={x.color} happy={i === at && !!answer} />
                <span><strong>{x.name}</strong><small>{x.who}</small></span>
              </button>
            ))}
          </div>
          <div className="spin-chat" aria-live="polite">
            <p className="pill">{s.name}</p>
            <p className="msg">{s.seen}</p>
            {!answer ? (
              <div key={at} className="ask">
                <b>{s.question}</b>
                {s.choices.map((c, i) => <button key={c} onClick={() => setAnswer(c)}><i>{i + 1}</i>{c}</button>)}
              </div>
            ) : (
              <>
                <p className="msg you">{answer}</p>
                <p className="msg"><b>How I’d start</b><br />{s.result}</p>
                <div className="talk-to">
                  <a href="https://t.me/Insane_45678">Message me on Telegram</a>
                  <a href={mail}>Email me this</a>
                </div>
              </>
            )}
            <div className="spin-foot"><span>{answer ? "Sounds useful? Say hello." : "Pick one of the two"}</span><button onClick={() => open((at + 1) % scenes.length)}>Next →</button></div>
          </div>
          <div className="spin-side">
            <Friend key={s.face} name={s.face} color={s.color} happy={!!answer} />
            <b>{s.name}</b>
            <h4>I’ve done this</h4>
            <ul>{s.proof.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
