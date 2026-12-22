import Image from "next/image";
import Menu from "./Menu";
import NavPet from "./NavPet";
import Parachute from "./Parachute";

// Forward-and-back loop baked into the file, so it stays at full 1080p.
function BoomerangVideoBg() {
  return (
    <div className="boom" aria-hidden="true">
      <video src="/tpl/hero-loop.mp4" autoPlay loop muted playsInline />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <BoomerangVideoBg />
      <Parachute />
      <nav className="topnav">
        <a href="#top" className="brand">Ayush Singh</a>
        <NavPet />
        <a className="btn hello" href="#contact">Say hello</a>
        <Menu />
      </nav>
      <div className="copy">
        <Image className="me" src="/me.png" alt="Ayush Singh" width={220} height={220} unoptimized priority />
        <h1>I work on AI agents, wallets, on-chain payments and privacy.</h1>
        <a className="btn" href="#projects">See my work</a>
      </div>
      <div className="info">
        <div className="two">
          <div>
            <small>What do I do?</small>
            <h2>AI x Blockchain <br />engineer</h2>
          </div>
          <p>Building at Superteam India, previously DevRel at NEAR. MCP servers, agentic payments, agent memory and verifiable compute.</p>
        </div>
        <div className="rows3">
          {[["01", "AI agents", "#projects"], ["02", "Open source", "#open-source"], ["03", "Blockchain", "#blockchain"]].map(([n, label, href]) => (
            <a key={n} href={href}>
              <span><i>{n}</i><i>/</i><b>{label}</b></span>
              <em>→</em>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
