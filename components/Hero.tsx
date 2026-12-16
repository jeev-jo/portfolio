import { experienceYears, links, mlrScale, roleStart, rudhra } from "@/data/profile";
import Experience from "./Experience";
import PhotoTile from "./PhotoTile";
import Globe from "./Globe";

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero__meta mono rise">
        <span>AI / ML Engineer</span>
        <span>Agentic systems · RAG · Fine-tuning</span>
        <span>LLM evaluation</span>
      </div>

      <div className="hero__namewrap">
        <h1 className="hero__name serif">
          <span className="hero__line">
            <span className="clip"><span className="word w1">Ajay</span></span>{" "}
            <span className="clip"><span className="word w2">Jeevan</span></span>
          </span>
          <span className="hero__line hero__line--right">
            <span className="clip"><em className="word w3">Jose<span className="accent">.</span></em></span>
          </span>
        </h1>
        <p className="hero__intro rise d2">
          <Experience initial={experienceYears()} as="words" /> years shipping LLM agents, retrieval and fine-tuned transformer models to production, currently in pharma.
        </p>
      </div>

      <div className="bento">
        <PhotoTile />

        <div className="card bento__thesis rise d2">
          <div className="bento__thesis-body">
            <p className="serif bento__thesis-quote">
              I build AI systems that have to <em className="accent">show their work.</em>
            </p>
            <p className="muted">
              Multi-agent pipelines, hybrid RAG and fully fine-tuned transformer models, built evaluation-first and shipped to production.
            </p>
          </div>
        </div>

        <Globe />

        <div className="bento__now rise d4">
          <div className="bento__now-top">
            <span className="live" />
            <span className="mono eyebrow eyebrow--inv">Now</span>
          </div>
          <div>
            <div className="serif bento__now-title">{rudhra.shortRole ?? rudhra.role}</div>
            <div className="bento__now-sub">{rudhra.company} · since {roleStart(rudhra)}</div>
          </div>
        </div>

        <div className="card bento__stat bento__stat--small rise d5">
          <span className="eyebrow mono">Agents</span>
          <div>
            <div className="serif stat-num">{mlrScale.agents}+</div>
            <div className="muted small">pluggable compliance agents</div>
          </div>
        </div>

        <div className="card bento__stat bento__stat--row rise d5">
          <div className="bento__stat-label">
            <span className="eyebrow mono">In production</span>
            <span className="muted small">years shipping GenAI</span>
          </div>
          <span className="serif stat-num stat-num--xl"><Experience initial={experienceYears()} /><em className="accent">+</em></span>
        </div>

        <div className="card bento__stat bento__stat--row rise d6">
          <div className="bento__stat-label">
            <span className="eyebrow mono">Rigor</span>
            <span className="muted small">compliance checks, one pipeline</span>
          </div>
          <span className="serif stat-num stat-num--xl">{mlrScale.checks}<em className="accent">+</em></span>
        </div>

        <div className="bento__links rise d6">
          <div className="bento__links-text">
            <span className="mono eyebrow eyebrow--dim">Elsewhere</span>
            <span className="serif bento__links-title">Let&apos;s compare notes.</span>
          </div>
          <div className="bento__links-btns">
            <a className="btn btn-outline-inv" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="btn btn-outline-inv" href={links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="btn btn-paper" href={`mailto:${links.email}`}>Email ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
