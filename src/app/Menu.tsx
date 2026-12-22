"use client";

import { useEffect, useState } from "react";

const links = [["About", "#about"], ["Experience", "#experience"], ["Open source", "#open-source"], ["Projects", "#projects"], ["Travel", "#travel"]];

// A row of links on wide screens, a three-line menu on phones.
export default function Menu() {
  const [open, setOpen] = useState(false);
  // "Say hello" sits outside the menu, so close on any jump within the page.
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <>
      <div id="menu" className={open ? "links open" : "links"}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
    </>
  );
}
