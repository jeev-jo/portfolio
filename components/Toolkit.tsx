"use client";

import { useState } from "react";
import { stack } from "@/data/profile";
import Reveal from "./Reveal";

const pad = (i: number) => String(i + 1).padStart(2, "0");

/** "Five things I do well": numbered rows; the sticky card on the right shows the active row's tools. */
export default function Toolkit() {
  const [active, setActive] = useState(0);
  const g = stack[active];

  return (
    <section id="stack" className="tk wrap">
      <Reveal className="shead">
        <h2 className="shead__title">Five things I do well</h2>
        <p className="shead__note">From the model to the pipeline around it, and the rules it has to follow.</p>
      </Reveal>

      <div className="tk__grid">
        <ol className="tk__rows">
          {stack.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                className={`tk__row${i === active ? " tk__row--on" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span className="mono tk__n">{pad(i)}</span>
                <span className="tk__name">{s.name}</span>
                <span className="tk__blurb">{s.blurb}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="tk__side">
          <div key={g.name} className="tk__card">
            <div className="tk__card-top mono">
              <span>{g.name}</span>
              <span>{pad(active)} / {pad(stack.length - 1)}</span>
            </div>
            <ul className="tk__tools">
              {g.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
