import { ArrowDown, ArrowUpRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero shell">
      <h1>
        Thoughtful design.
        <br />
        <span>Purposeful code.</span>
      </h1>
      <div className="hero-top">
        <p>Vince Andrew Lacuesta</p>
        <p>
          Student developer <span className="dot" /> Always learning
        </p>
      </div>
      <div className="hero-bottom">
        <p>
          I build web experiences that bring people
          <br className="desktop-break" /> and ideas together. One project at a
          time.
        </p>
        <a className="button primary" href="#work">
          Explore my work <ArrowDown size={19} />
        </a>
      </div>
      <a
        href="#work"
        className="hero-project"
        aria-label="Explore the featured Give and Take project"
      >
        <div className="hero-project-copy">
          <h2>
            Good things happen
            <br />
            when we share.
          </h2>
          <p>Give & Take — a peer-tutoring experience.</p>
          <p className="preview-disclosure">Stylized concept preview</p>
          <span className="inline-link">
            Discover the project <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="project-preview">
          <div className="preview-toolbar">
            <span />
            <span />
            <span />
            <p>give & take</p>
          </div>
          <div className="preview-content">
            <span className="preview-brand">
              give<span>&</span>take
            </span>
            <p className="preview-small">A community that learns together.</p>
            <h3>
              A little help.
              <br />A lot of possibility.
            </h3>
            <span className="preview-cta">
              Find your learning partner <ArrowUpRight size={13} />
            </span>
            <div className="preview-bottom">
              <span>Learn something new.</span>
              <span>Share what you know.</span>
            </div>
          </div>
        </div>
      </a>
      <div className="hero-caption">
        <span>Designed for people. Built for the web.</span>
        <span>React / Vite / Tailwind CSS</span>
      </div>
    </section>
  );
}
