import Hero from "./Hero";
import About from "./About";
import Chains from "./Chains";
import Spin from "./Spin";
import Timeline from "./Timeline";
import OpenSource from "./OpenSource";
import Projects from "./Projects";
import Travel from "./Travel";
import { Walkers } from "./Dystil";
import Footer from "./Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Spin />
        <About />
        <Chains />
        <Timeline />
        <OpenSource />
        <Projects />
        <Travel />
        <Walkers />
      </main>
      <Footer />
    </>
  );
}
