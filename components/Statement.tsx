"use client";

import { useEffect, useRef } from "react";
import { allProjects, offer, statement } from "@/data/profile";

// The most-used tools across the projects, with how many projects use each.
const toolCounts = (() => {
  const counts = new Map<string, number>();
  allProjects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
  return [...counts.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 7);
})();

/** A large statement whose words darken as it scrolls into view, then the three-column summary. */
export default function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>(".st__w"));
    el.classList.add("st--live");
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.25)));
      const lit = p * (words.length + 3);
      words.forEach((w, i) => w.style.setProperty("--lit", String(Math.min(1, Math.max(0, lit - i)))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const split = (text: string, cls: string) =>
    text.split(" ").map((w, i) => (
      <span key={`${cls}${i}`}><span className={`st__w ${cls}`}>{w}</span> </span>
    ));

  return (
    <section className="st wrap" aria-label="Approach">
      <h2 ref={ref} className="st__text">
        {split(statement.lead, "st__lead")}
        {split(statement.rest, "st__rest")}
      </h2>

      <ul className="st__chips">
        {toolCounts.map(([t, n]) => (
          <li key={t} className="st__chip">
            {t} <span className="mono">{n} projects</span>
          </li>
        ))}
      </ul>

      <div className="offer">
        {offer.map((o) => (
          <div key={o.title} className="offer__col">
            <h3>{o.title}</h3>
            <p>{o.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
