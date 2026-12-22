import Image from "next/image";
import chains from "@/data/chains.json";
import { GitHubIcon, SiteIcon } from "./Icons";

const gh = "https://github.com/ayushsingh82/";

// [chain, logo, what I built there, [project, repository]]
const shipped: [string, string, string, [string, string][]][] = [
  ["Solana", "solana-foundation", "Margin perps and private payments", [["CoMargin", gh + "CoMargin"], ["IncoPay", "https://github.com/IncoPay/IncoPay"]]],
  ["NEAR", "near", "Cross-chain intents and confidential AI", [["NeXchange", gh + "Nexchange"], ["AshWallet", gh + "AshWallet"], ["Confide", gh + "Confide"]]],
  ["Stellar", "stellar", "Private x402 payments and MCP", [["ZeroGate", gh + "ZeroGate"], ["x402 sessions", "https://github.com/x402-sessions"], ["Stellar-MCP", gh + "Stellar-MCP"]]],
  ["Ethereum", "ethereum", "Private swaps and sealed-bid launches", [["Privora", gh + "Privora"], ["BlindPool", gh + "BlindPool"]]],
  ["Base", "base", "USDC vouchers and feed-to-stock baskets", [["FloatPay", gh + "FloatPay"], ["StockReel", gh + "StockReel"]]],
  ["BNB Chain", "bnb", "AI-drafted stock baskets", [["Sourcefolio", gh + "Sourcefolio"]]],
  ["Mantle", "mantlenetworkio", "Stealth-address transfers", [["MNT-Stealth", gh + "MNT-Stealth"]]],
  ["Polygon", "0xPolygon", "Private fund reception", [["POL-Stealth", gh + "POL-Stealth"]]],
];
const live: Record<string, string> = {"CoMargin": "https://co-margin.vercel.app", "IncoPay": "https://inco-pay.vercel.app/", "NeXchange": "https://nexchange-near.vercel.app/", "AshWallet": "https://ash-wallet.vercel.app/", "Confide": "https://confide-ide.vercel.app/", "ZeroGate": "https://zerogate-stellar.vercel.app/", "x402 sessions": "https://x402-session-app.vercel.app/", "BlindPool": "https://blind-pool.vercel.app", "FloatPay": "https://float-pay.vercel.app/", "StockReel": "https://stock-reel.vercel.app", "Sourcefolio": "https://sourcefolio-bnb.vercel.app/", "MNT-Stealth": "https://mnt-stealth.vercel.app/"};
const colours: Record<string, string> = { Solana: "#9945ff", NEAR: "#00c77a", Stellar: "#111111", Ethereum: "#627eea", Base: "#0000ff", "BNB Chain": "#f0b90b", Mantle: "#14b8a6", Polygon: "#8247e5" };

const others = chains.filter(([name]) => !shipped.some(([s]) => s === name));

export default function Chains() {
  return (
    <section id="blockchain" className="chains">
      <h2>Blockchain</h2>
      <p>What I’ve shipped, chain by chain.</p>
      <ul className="built">
        {shipped.map(([name, logo, what, projects]) => (
          <li key={name} style={{ "--brand": colours[name] } as React.CSSProperties}>
            <Image src={`/chains/${logo}.png`} alt="" width={52} height={52} />
            <h3>{name}</h3>
            <p>{what}</p>
            <div>
              {projects.map(([project, href]) => (
                <span key={project} className="project">
                  {project}
                  <a href={href} aria-label={`${project} code on GitHub`} title="Code">
                    <GitHubIcon />
                  </a>
                  {live[project] && (
                    <a href={live[project]} aria-label={`${project} live site`} title="Live site">
                      <SiteIcon />
                    </a>
                  )}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <h4>Also worked with</h4>
      {[others.slice(0, Math.ceil(others.length / 2)), others.slice(Math.ceil(others.length / 2))].map((row, i) => (
        <div key={i} className={`ticker${i ? " back" : ""}`}>
          <ul>
            {[...row, ...row, ...row, ...row].map(([name, logo], n) => (
              <li key={n} aria-hidden={n >= row.length}>
                <Image src={logo} alt="" width={28} height={28} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
