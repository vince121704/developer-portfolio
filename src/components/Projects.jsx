import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { projects } from "../data";
function Project({ project }) {
  const { title, type, summary, repo, live, id } = project;
  return (
    <article className="project-row">
      <a
        className="project-snapshot"
        href={live || repo}
        target="_blank"
        rel="noreferrer"
        aria-label={
          live ? `Open ${title} live website` : `View ${title} source code`
        }
      >
        <img
          src={`${import.meta.env.BASE_URL}screenshots/${id}.png`}
          alt={`${title} screenshot`}
          width="1440"
          height="1000"
          loading="lazy"
        />
      </a>
      <div className="project-copy">
        <h3>{title}</h3>
        <p className="project-type">{type}</p>
        <p>{summary}</p>
        <div className="flex flex-wrap gap-5 project-links">
          {live && (
            <a href={live} target="_blank" rel="noreferrer">
              Open project
            </a>
          )}
          <a href={repo} target="_blank" rel="noreferrer">
            View code
          </a>
        </div>
      </div>
    </article>
  );
}
export default function Projects() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      projects.filter((p) =>
        `${p.title} ${p.summary} ${p.tags.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase().trim()),
      ),
    [query],
  );
  return (
    <section id="work" className="section shell">
      <div className="section-heading">
        <h2>My projects</h2>
        <p>
          Here are my WEBPROG activities and other projects. Open a website or
          check its code.
        </p>
      </div>
      <div className="filter-bar">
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
          <p>Try another project name.</p>
          <button
            className="button"
            onClick={() => {
              setQuery("");
            }}
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}
