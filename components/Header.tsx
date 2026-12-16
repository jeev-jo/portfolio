"use client";

import { useEffect, useState } from "react";
import { links } from "@/data/profile";

/** Floating bar that slides in once the hero has scrolled away (the hero has its own nav). */
export default function Header() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { rootMargin: "-120px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <header className={`bar${shown ? " bar--on" : ""}`} aria-hidden={!shown}>
      <a href="#top" className="bar__brand" tabIndex={shown ? 0 : -1}>Ajay</a>
      <nav className="bar__nav" aria-label="Main">
        <a href="#work" tabIndex={shown ? 0 : -1}>Work</a>
        <a href="#stack" tabIndex={shown ? 0 : -1}>Toolkit</a>
        <a href="#about" tabIndex={shown ? 0 : -1}>About</a>
        <a href="#contact" tabIndex={shown ? 0 : -1}>Contact</a>
      </nav>
      <a className="pill pill--orange" href={links.resume} download tabIndex={shown ? 0 : -1}>
        Résumé <span className="pill__dot" aria-hidden="true">↓</span>
      </a>
    </header>
  );
}
