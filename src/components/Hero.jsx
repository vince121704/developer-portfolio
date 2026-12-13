import { ArrowDown } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero shell">
      <h1>Hi, I’m Vince.</h1>
      <p>
        My name is Vince Andrew Lacuesta. I’m from section IT251, and this is my
        portfolio for Web Programming. I’m a SoCIT (School of Computing and
        Information Technologies) student at Asia Pacific College.
      </p>
      <a className="button primary" href="#work">
        View my projects <ArrowDown size={16} />
      </a>
    </section>
  );
}
