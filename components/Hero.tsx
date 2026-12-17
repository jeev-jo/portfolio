import Image from "next/image";
import { experienceYears, links, productionProjects, rudhra } from "@/data/profile";
import Experience from "./Experience";

export default function Hero() {
  return (
    <section id="top" className="hx">
      <div className="hx__panel">
        <a href="#top" className="hx__brand">
          <span className="hx__mark" aria-hidden="true">AJ</span>
          Ajay Jeevan Jose
        </a>

        <h1 className="hx__name">
          <span className="hx__name-word">Ajay</span>
          <span className="hx__name-rest">Jeevan Jose</span>
        </h1>

        {/* The ledge sits in the gap under the elbow, so the portrait leans on it. */}
        <div className="hx__figure">
          <Image
            src="/ajay-hero-2.png"
            alt="Ajay Jeevan Jose"
            fill
            priority
            sizes="(max-width: 900px) 70vw, 36vw"
            className="hx__portrait"
          />
          <div className="hx__ledge">
            <span className="hx__ledge-n">{productionProjects}</span>
            <span className="hx__ledge-text">
              production AI projects
              <span className="mono">Pharma · life sciences</span>
            </span>
          </div>
        </div>

        <div className="hx__bottom">
          <span className="mono hx__role">— AI / ML Engineer</span>
          <div className="hx__ctas">
            <a className="pill pill--light" href="#work">View my work <span className="pill__dot" aria-hidden="true">→</span></a>
            <a className="hx__link" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>

      <aside className="hx__card">
        <nav className="hx__nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#stack">Toolkit</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="hx__intro">
          <p className="hx__hello">
            Hi, I&apos;m <span className="o">Ajay</span>. I build <span className="o">AI that shows its work</span>, from
            multi-agent pipelines to fine-tuned models, for teams that can&apos;t afford a wrong answer.
          </p>
          <ul className="mono hx__list">
            <li>Multi-agent LLM pipelines</li>
            <li>Hybrid RAG &amp; reranking</li>
            <li>Fine-tuned transformers</li>
          </ul>
        </div>

        <div className="hx__cv">
          <span className="mono hx__label">Résumé</span>
          <div className="hx__cvcard">
            <strong>Ajay Jeevan Jose</strong>
            <span>{rudhra.shortRole ?? rudhra.role} · {rudhra.company}</span>
            <a className="pill pill--dark pill--block" href={links.resume} download>
              Download CV <span className="pill__dot" aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hx__meta mono">
            <span>In production AI</span>
            <span><Experience initial={experienceYears()} />+ years · Kerala, remote</span>
          </div>
        </div>
      </aside>
    </section>
  );
}
