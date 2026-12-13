import { ArrowDown } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero shell">
      <h1>Hi, I’m Vince.</h1>
      <p className="hero-role">Vince Andrew Lacuesta · WEBPROG IT251</p>
      <p>
        I’m a student at Asia Pacific College learning web development. Here are
        the projects and activities I’ve worked on for class.
      </p>
      <a className="button primary" href="#work">
        View my projects <ArrowDown size={16} />
      </a>
    </section>
  );
}
