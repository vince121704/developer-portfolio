import { skills } from "../data";
export default function About() {
  return (
    <section id="about" className="shell about-section">
      <h2>About me</h2>
      <p>
        I’m Vince Andrew Lacuesta, a student at Asia Pacific College. I’m
        learning HTML, CSS, JavaScript, and React through our WEBPROG
        activities.
      </p>
      <p>
        This portfolio puts my class projects in one place, from a basic HTML
        page to the React version of Give & Take.
      </p>
      <h3 className="skills-heading">Skills and tools</h3>
      <div className="skills">
        {skills.map(({ name, items }) => (
          <div className="skill-row" key={name}>
            <h3>{name}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
