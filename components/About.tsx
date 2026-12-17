import Image from "next/image";
import { about, certifications, education, links, qualitest, rudhra, stack } from "@/data/profile";
import Reveal from "./Reveal";
import { DownloadIcon } from "./Icons";

const years = (period: string) => period.replace("Present", "present").replace(/[A-Z][a-z]{2} /g, "");

/** About (photo + line) and the résumé block (dark card + timeline rows). */
export default function About() {
  const rows = [
    { k: "Now", title: `${rudhra.role}, ${rudhra.company}`, text: rudhra.blurb, when: years(rudhra.period) },
    { k: "Before", title: `${qualitest.role}, ${qualitest.company}`, text: qualitest.blurb, when: years(qualitest.period) },
    ...[...education].reverse().map((e, i) => ({
      k: i === 0 ? "Education" : "",
      title: e.title,
      text: `${e.place} · ${e.score}`,
      when: e.eyebrow.match(/\d{4}/)?.[0] ?? "",
    })),
  ];

  return (
    <>
      <section id="about" className="ab wrap">
        <Reveal className="ab__photo">
          <Image src="/ajay-office.jpg" alt="Portrait of Ajay Jeevan Jose" fill sizes="(max-width: 900px) 100vw, 40vw" className="ab__img" />
        </Reveal>
        <Reveal className="ab__text">
          <h2 className="ab__line">{about.lead} <span>{about.rest}</span></h2>
          <p>{about.text}</p>
        </Reveal>
      </section>

      <section id="education" className="cv wrap" aria-labelledby="cv-title">
        <Reveal className="shead">
          <h2 id="cv-title" className="shead__title">My résumé</h2>
          <p className="shead__note">The short version: experience, education and tools.</p>
        </Reveal>

        <div className="cv__grid">
          <Reveal className="cv__card">
            <span className="mono cv__who">Ajay Jeevan Jose</span>
            <p className="cv__pitch">AI engineer building agents, retrieval and fine-tuned models for regulated industries.</p>
            <div className="cv__actions">
              <a className="pill pill--orange" href={links.resume} download>Download CV <span className="pill__dot" aria-hidden="true"><DownloadIcon /></span></a>
              <a className="cv__view" href={links.resume} target="_blank" rel="noopener noreferrer">View in browser</a>
            </div>
            <span className="mono cv__meta">PDF · Kerala, India · Remote</span>
          </Reveal>

          <div className="cv__rows">
            {rows.map((r) => (
              <Reveal key={r.title} className="cv__row">
                <span className="mono cv__k">{r.k}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <span className="mono cv__when">{r.when}</span>
              </Reveal>
            ))}
            <Reveal className="cv__row">
              <span className="mono cv__k">Certified</span>
              <div className="cv__chips">
                {certifications.map((c) => <span key={c.title} className="cv__chip">{c.title}</span>)}
              </div>
              <span />
            </Reveal>
            <Reveal className="cv__row">
              <span className="mono cv__k">Core</span>
              <div className="cv__chips">
                {stack[0].items.slice(0, 8).map((t) => <span key={t} className="cv__chip">{t}</span>)}
              </div>
              <span />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
