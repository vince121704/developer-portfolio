import { skills } from "../data";
export default function About() {
  return (
    <section id="about" className="shell about-section">
      <h2>About me</h2>
      <p>
        I’m still learning how to make websites. So far, I’ve used HTML, CSS,
        JavaScript, and React in our activities.
      </p>
      <p>
        I made this site to keep my work in one place. Some projects are pretty
        simple, but each one helped me learn something new.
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
