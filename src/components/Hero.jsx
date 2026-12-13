import { ArrowDown } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero shell">
      <h1>Hi, I’m Vince.</h1>
      <p>
        My name is Vince Andrew Lacuesta from section IT251 in the Web
        Programming course. I am a student of the School of Computing and
        Information Technologies (SoCIT) at Asia Pacific College. Here are the
        activities I’ve worked on for class.
      </p>
      <a className="button primary" href="#work">
        View my projects <ArrowDown size={16} />
      </a>
    </section>
  );
}
