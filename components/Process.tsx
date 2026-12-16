import { process } from "@/data/profile";
import Reveal from "./Reveal";

/** "How I work": four cards, each a step, in alternating treatments. */
export default function Process() {
  return (
    <section className="pr wrap" aria-labelledby="pr-title">
      <Reveal className="shead">
        <h2 id="pr-title" className="shead__title">Measured before it&apos;s tuned</h2>
        <p className="shead__note">How every system I build goes from a question to production.</p>
      </Reveal>

      <div className="pr__grid">
        {process.map((s) => (
          <Reveal key={s.n} className={`pr__card pr__card--${s.tone}`}>
            {s.tone === "chart" && (
              <span className="pr__bars" aria-hidden="true">
                {[34, 52, 46, 68, 61, 82, 94].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
              </span>
            )}
            {s.tone === "light" && <span className="pr__dots" aria-hidden="true" />}
            <div className="pr__top mono">
              <span>{s.n}</span>
              <span>{s.label}</span>
            </div>
            <div className="pr__body">
              <h3 className="pr__title">{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
