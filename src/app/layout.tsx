import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });

const title = "Ayush Singh · MCP servers, agentic payments and DevRel";
const description = "AI agents, agentic payments, open-source work, projects and travel.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
