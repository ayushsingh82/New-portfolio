import Ride from "./Ride";

// Dates and descriptions follow my LinkedIn. Oldest first: the ride goes forward in time.
const work = [
  { when: "Nov 2023 – Mar 2024", title: "Router Protocol", sub: "Dev Ambassador", logo: "/work/router.png", points: ["Wrote developer docs for building with Router Protocol.", "Built cross-chain dApps with Router Protocol.", "Ran workshops and developer sessions, online and in person."] },
  { when: "Apr – Jun 2024", title: "Evolve Network", sub: "Blockchain Architect", logo: "/work/evolve.png", points: ["Explained complex AI and blockchain ideas in simple articles.", "Researched decentralized AI infrastructure: subnets, data sharing and agent networks.", "Explored compute and incentive mechanisms for node operators."] },
  { when: "Apr – Jun 2024", title: "Oraichain Labs", sub: "Developer Specialist", logo: "/work/oraichain.png", points: ["Ran workshops and wrote step-by-step guides to help new developers start building.", "Maintained technical documentation and developer starter kits.", "Debugged issues across developer tools and codebases."] },
  { when: "May 2024 – May 2025", title: "CoinDCX", sub: "Contributor", logo: "/work/coindcx.png", points: ["Contributed to Okto, CoinDCX’s Web3 product.", "Created developer onboarding content.", "Created content on X."] },
  { when: "Oct – Dec 2024", title: "Spathion Labs", sub: "Blockchain Developer", logo: "/work/spathion.png", points: ["Developed and audited smart contracts.", "Integrated contracts with the frontend.", "Documented contract behaviour and integration steps."] },
  { when: "Dec 2024 – May 2025", title: "GOAT Network", sub: "Blockchain Developer", logo: "/work/goat.png", points: ["Built a full-stack MVP across frontend, backend and smart contracts.", "Connected wallets and on-chain transactions to the frontend.", "Delivered a production-ready prototype."] },
  { when: "Jul – Dec 2025", title: "NEAR", sub: "DevRel, NEAR Protocol", logo: "/work/near.svg", points: ["Created developer tutorials, technical videos, documentation and ecosystem content.", "Onboarded developers through workshops, technical support and hands-on examples.", "Built starter kits and templates, and worked on NEAR Intents and the Cross-Chain SIG."] },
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
