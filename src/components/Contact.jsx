import { profile } from "../data";

const links = [
  { label: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="section shell contact-section">
      <h2>Contact</h2>
      <p>
        You can email me at my school address or find me on GitHub and LinkedIn.
      </p>
      <ul className="contact-links">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              {...(href.startsWith("https:")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
