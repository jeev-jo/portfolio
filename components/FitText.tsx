"use client";

import { useEffect, useRef } from "react";

/** Text sized to fill its container's width exactly (refined over a few passes). */
export default function FitText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const b = box.current;
    const t = text.current;
    if (!b || !t) return;
    const fit = () => {
      const target = b.clientWidth;
      let size = 100;
      for (let i = 0; i < 4; i++) {
        t.style.fontSize = `${size}px`;
        const w = t.getBoundingClientRect().width;
        if (!w) return;
        size *= target / w;
      }
      t.style.fontSize = `${size}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className={`fit ${className}`} aria-hidden="true">
      <span ref={text} className="fit__text">{children}</span>
    </div>
  );
}
