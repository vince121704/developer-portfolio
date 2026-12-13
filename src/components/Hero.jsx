import { ArrowDown } from "lucide-react";
export default function Hero({ theme, onToggleTheme }) {
  return (
    <section className="hero shell">
      <div className="theme-surprise">
        <button
          type="button"
          className="star-button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <svg className="hero-star" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 2 29 19 46 24 29 29 24 46 19 29 2 24 19 19Z" />
          </svg>
        </button>
        <span className="surprise-hint">(click here for a surprise!)</span>
      </div>
      <h1>hello, my name is vince!</h1>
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
