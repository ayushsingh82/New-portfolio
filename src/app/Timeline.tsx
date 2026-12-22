import Ride from "./Ride";

// Dates and descriptions follow my LinkedIn. Oldest first: the ride goes forward in time.
const work = [
  { when: "Nov 2023 – Mar 2024", title: "Router Protocol", sub: "Dev Ambassador", logo: "/work/router.png", points: ["Built cross-chain dApps with Router Protocol.", "Ran workshops and developer sessions, online and in person."] },
  { when: "Apr – Jun 2024", title: "Evolve Network", sub: "Blockchain Architect", logo: "/work/evolve.png", points: ["Researched decentralized AI infrastructure: subnets, data sharing and agent networks.", "Explored compute and incentive mechanisms for node operators."] },
  { when: "Apr – Jun 2024", title: "Oraichain Labs", sub: "Developer Specialist", logo: "/work/oraichain.png", points: ["Maintained technical documentation and developer starter kits.", "Debugged issues across developer tools and codebases."] },
  { when: "May 2024 – May 2025", title: "CoinDCX", sub: "Contributor", logo: "/work/coindcx.png", points: ["Contributed to Okto, creating developer onboarding content."] },
  { when: "Oct – Dec 2024", title: "Spathion Labs", sub: "Blockchain Developer", logo: "/work/spathion.png", points: ["Developed and audited smart contracts and wired them into the frontend.", "Did protocol research for engineering and documentation."] },
  { when: "Dec 2024 – May 2025", title: "GOAT Network", sub: "Blockchain Developer", logo: "/work/goat.png", points: ["Built a full-stack MVP across frontend, backend and smart contracts.", "Delivered a production-ready prototype."] },
  { when: "Jul – Dec 2025", title: "NEAR", sub: "DevRel, NEAR Protocol", logo: "/work/near.svg", points: ["Built developer starter kits and templates to simplify onboarding.", "Wrote blogs, tutorials and video guides.", "Improved documentation and tooling guidance."] },
  { when: "Dec 2025 – Jul 2026", title: "Locus", sub: "Full Stack Blockchain Engineer", logo: "/work/locus.png", points: ["Built Locus end to end: every booking mints tripUSD, a USD-backed soulbound stablecoin redeemable on future trips.", "Added Solana wallets and a Privy embedded wallet across stays, flights, experiences and eSIMs.", "Worked on the Visa card integration for the Locus Card."] },
  { when: "Mar 2026 – Present", title: "Superteam India", sub: "Full-time", logo: "/work/superteam.png", points: ["Built IncoPay, a privacy-preserving payment protocol on Solana that extends x402 into session-based micropayments: sign once, pay for many API and inference calls.", "Shipped the solana-x402-sessions SDK on npm and a hosted facilitator that enforces spending caps, with encrypted amounts through Inco Lightning.", "Added Kora for gasless payments, so users transact without holding SOL."] },
];

export default function Timeline() {
  return (
    <section id="experience" className="time">
      <div className="inner">
        <Ride stops={work} />
      </div>
    </section>
  );
}
