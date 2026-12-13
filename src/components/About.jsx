import { skills } from "../data";
export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="shell about-grid">
        <div>
          <h2>
            A work in
            <br />
            progress<span>.</span>
          </h2>
          <p className="about-note">
            Curious by nature.
            <br />
            Developer by practice.
          </p>
        </div>
        <div>
          <p className="about-lead">
            Hi, I’m Vince. I’m learning to turn good ideas into thoughtful
            digital experiences.
          </p>
          <p>
            My projects bring together web programming and user-centered design.
            Give & Take started as a way to make peer learning more
            approachable; rebuilding it with React helped me connect design
            decisions with reusable code.
          </p>
          <p>
            I like working through the small details: how a page behaves on a
            phone, whether a button makes sense, and how to keep the code clear
            for the next person reading it.
          </p>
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
        </div>
      </div>
    </section>
  );
}
