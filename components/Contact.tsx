import { links } from "@/data/profile";
import Reveal from "./Reveal";
import FitText from "./FitText";

/** Closing call to action (dark card + portrait card), then the black footer with the name edge to edge. */
export default function Contact() {
  return (
    <>
      <section className="cta wrap" aria-labelledby="cta-title">
        <Reveal className="cta__card">
          <span className="cta__pattern" aria-hidden="true" />
          <h2 id="cta-title" className="cta__title">Let&apos;s build AI that passes the audit.</h2>
          <div className="cta__foot">
            <a className="pill pill--orange" href={`mailto:${links.email}`}>Write to me <span className="pill__dot" aria-hidden="true">→</span></a>
            <div className="mono cta__status">
              <span><i className="cta__live" /> Based in Kerala, India · Working remotely</span>
              <span>{links.email}</span>
            </div>
          </div>
        </Reveal>
        <Reveal className="cta__side">
          <span className="mono cta__label">Elsewhere</span>
          <div className="cta__links">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={links.resume} download>Résumé <span aria-hidden="true">↓</span></a>
          </div>
        </Reveal>
      </section>

      <footer id="contact" className="ft">
        <div className="wrap ft__top">
          <div className="ft__hello">
            <span className="mono ft__label">Say hello</span>
            <a className="ft__email" href={`mailto:${links.email}`}>
              {links.email} <span className="ft__arrow" aria-hidden="true">→</span>
            </a>
            <span className="ft__status"><i className="cta__live" /> AI engineer · Kerala, India · Remote</span>
          </div>
          <nav className="ft__cols" aria-label="Footer">
            <div>
              <span className="mono ft__label">Site</span>
              <a href="#work">Work</a>
              <a href="#stack">Toolkit</a>
              <a href="#about">About</a>
              <a href="#education">Résumé</a>
            </div>
            <div>
              <span className="mono ft__label">Profiles</span>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={links.resume} download>Download CV</a>
            </div>
          </nav>
        </div>

        <div className="wrap">
          <FitText className="ft__name">Ajay</FitText>
        </div>

        <div className="wrap ft__bottom">
          <span>© {new Date().getFullYear()} Ajay Jeevan Jose. AI engineer.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
