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
      <a
        className="project-snapshot"
        href={live}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${title} live website`}
      >
        <img
          src={`${import.meta.env.BASE_URL}screenshots/${id}.png`}
          alt={`${title} — screenshot of the live project`}
          width="1440"
          height="1000"
          loading="lazy"
        />
      </a>
      <div className="project-copy">
        <h3>{title}</h3>
        <p className="project-type">{type}</p>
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
            More about this project <ArrowDown size={15} />
          </summary>
          <dl>
            <dt>What it’s for</dt>
            <dd>{problem}</dd>
            <dt>How I made it</dt>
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
        <h2>My projects</h2>
        <p>
          These are my WEBPROG activities and Give & Take projects. You can open
          each website or check the code.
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
      <div className="project-grid">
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
