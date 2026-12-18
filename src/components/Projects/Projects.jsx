import { FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data";
import "./Projects.scss";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-header reveal">
        <span className="section-tag">What I've built</span>
        <h2 className="section-title">Projects</h2>
      </div>
      <div className="project-list">
        {projects.map((p, i) => (
          <div
            className="project-card reveal"
            key={i}
            style={{ "--accent": p.accent, animationDelay: `${i * 0.08}s` }}
          >
            <div className="card-top">
              <span className="card-number">0{i + 1}</span>
              {p.url ? (
                <a href={`https://${p.url}`} target="_blank" rel="noopener noreferrer" className="card-link">
                  {p.url} <FaExternalLinkAlt />
                </a>
              ) : (
                <span className="card-link muted">Internship Project</span>
              )}
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="card-highlights">
              {p.highlights.map((h, j) => <li key={j}>{h}</li>)}
            </ul>
            <div className="card-tech">
              {p.tech.map((t) => <span className="tech-tag" key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
