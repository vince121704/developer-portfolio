import { useState } from "react";
const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="shell flex items-center justify-between gap-4">
        <a href="#" className="wordmark" aria-label="vxnce home">
          vxnce
        </a>
        <nav
          aria-label="Main navigation"
          className={open ? "navigation is-open" : "navigation"}
          id="main-navigation"
        >
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="github-link"
            href="https://github.com/vince121704"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            className="icon-button theme-button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
          <button
            className="icon-button menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
