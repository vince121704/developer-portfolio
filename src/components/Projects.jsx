import { useMemo, useState } from "react";
import { ArrowUpRight, ArrowDown, Search } from "lucide-react";
import { projects } from "../data";
const categories = ["All", "React", "UI/UX", "Web"];
function Project({ project }) {
  const {
    title,
    type,
    summary,
    tags,
    repo,
    live,
    problem,
    approach,
    learning,
    id,
  } = project;
  return (
    <article className="project-row">
      <div className={`project-art art-${id}`} aria-hidden="true">
        {id === "give-take-react" ? (
          <>
            <span className="art-label">PEER LEARNING, REIMAGINED</span>
            <strong>
              give<span>&</span>take
            </strong>
            <span className="art-foot">A little help goes a long way.</span>
          </>
        ) : id === "give-take-userdes" ? (
          <>
            <span className="art-label">MADE FOR THE APC COMMUNITY</span>
            <strong>
              Better
              <br />
              together<span>.</span>
            </strong>
            <span className="art-foot">Ask. Learn. Share.</span>
          </>
        ) : (
          <>
            <span className="art-label">EXPLORING THE WEB</span>
            <strong>
              Geo
              <br />
              Master<span>↗</span>
            </strong>
            <span className="art-foot">An experiment in HTML.</span>
          </>
        )}
      </div>
      <div className="project-copy">
        <p className="project-type">{type}</p>
        <h3>{title}</h3>
        <p>{summary}</p>
        <ul className="tags" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-5 project-links">
          {live && (
            <a href={live} target="_blank" rel="noreferrer">
              Live website <ArrowUpRight size={16} />
            </a>
          )}
          <a href={repo} target="_blank" rel="noreferrer">
            Source code <ArrowUpRight size={16} />
          </a>
        </div>
        <details>
          <summary>
            Behind the project <ArrowDown size={15} />
          </summary>
          <dl>
            <dt>The goal</dt>
            <dd>{problem}</dd>
            <dt>The approach</dt>
            <dd>{approach}</dd>
            <dt>What I learned</dt>
            <dd>{learning}</dd>
          </dl>
        </details>
      </div>
    </article>
  );
}
export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          `${p.title} ${p.summary} ${p.tags.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase().trim()),
      ),
    [category, query],
  );
  return (
    <section id="work" className="section shell">
      <div className="section-heading">
        <h2>
          Selected work<span>.</span>
        </h2>
        <p>
          Ideas, experiments, and lessons
          <br />
          turned into something you can use.
        </p>
      </div>
      <div className="filter-bar">
        <div className="filters" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={17} />
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            type="search"
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {filtered.length} projects found
      </p>
      <div>
        {filtered.map((project) => (
          <Project key={project.id} project={project} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty">
          <h3>No projects found.</h3>
          <p>Try another keyword or explore all of my work.</p>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
