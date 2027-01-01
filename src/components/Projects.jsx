import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { Icon } from "./Icons";

const FILTERS = ["All", "Real-Time", "Full Stack", "Automation"];

const AutomationPreview = ({ metricBadge }) => (
  <div className="automation-preview" aria-hidden="true">
    <div className="automation-grid-bg" />
    <div className="automation-content">
      <div className="automation-flow">
        <div className="flow-node">
          <span className="flow-dot" />
          <span className="mono">Upwork Feed</span>
        </div>
        <div className="flow-line" />
        <div className="flow-node flow-node-active">
          <Icon name="workflow" size={14} />
          <span className="mono">Selenium Classifier</span>
        </div>
        <div className="flow-line" />
        <div className="flow-node">
          <span className="flow-dot flow-dot-emerald" />
          <span className="mono">Google Sheets</span>
        </div>
      </div>

      <div className="automation-stats mono">
        <div className="auto-row">
          <span className="auto-key">Node.js / TS</span>
          <span className="auto-bar"><span style={{ width: "86%" }} /></span>
        </div>
        <div className="auto-row">
          <span className="auto-key">Python / AI</span>
          <span className="auto-bar"><span style={{ width: "74%" }} /></span>
        </div>
        <div className="auto-row">
          <span className="auto-key">React / Angular</span>
          <span className="auto-bar"><span style={{ width: "68%" }} /></span>
        </div>
      </div>

      <span className="automation-badge mono">{metricBadge}</span>
    </div>
  </div>
);

const Projects = () => {
  const [sectionRef, isVisible] = useReveal();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const visibleProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <span className="section-kicker mono">03 / Selected Work</span>
            <h2 className="section-title">
              Projects &amp; <span className="text-gradient">internal tools.</span>
            </h2>
          </div>

          <div className="filter-group" role="tablist" aria-label="Filter projects">
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`filter-btn ${filter === tab ? "is-active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const cardUrl = project.liveUrl || project.githubUrl;
            const displayUrl = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : project.githubUrl
                ? project.githubUrl.replace(/^https?:\/\//, "")
                : "internal-tool / clerisy";

            return (
            <article key={project.id} className="card project-card">
              <div className="browser-chrome">
                <div className="browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                {cardUrl ? (
                  <a
                    href={cardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="browser-url browser-url-link mono"
                    title={`Open ${displayUrl} in a new tab`}
                  >
                    <span>{displayUrl}</span>
                    <Icon name="arrow-up-right" size={12} />
                  </a>
                ) : (
                  <span className="browser-url mono">{displayUrl}</span>
                )}
              </div>

              <button
                type="button"
                className="project-media-btn"
                onClick={() => setSelected(project)}
                aria-label={`Inspect ${project.title} details`}
              >
                <div className="project-media">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="project-img"
                      loading="lazy"
                    />
                  ) : (
                    <AutomationPreview metricBadge={project.metricBadge} />
                  )}
                  <div className="project-media-overlay">
                    <span className="overlay-pill mono">View case details</span>
                  </div>
                </div>
              </button>

              <div className="project-body">
                <div className="project-meta mono">
                  <span className="category-pill">{project.category}</span>
                  <span className="project-period">{project.period}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <div className="tag-list project-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag mono">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-link action-primary"
                    >
                      <span>Live Demo</span>
                      <Icon name="arrow-up-right" size={16} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-link"
                    >
                      <Icon name="github" size={15} />
                      <span>Source Code</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="action-link action-ghost"
                    onClick={() => setSelected(project)}
                  >
                    <span>Details</span>
                    <Icon name="arrow-right" size={15} />
                  </button>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal (portaled to body so fixed positioning is always viewport-centered) */}
      {selected &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <div>
                  <span className="section-kicker mono modal-kicker">
                    {selected.category} · {selected.period}
                  </span>
                  <h3 id="project-modal-title" className="modal-title">
                    {selected.title}
                  </h3>
                  <p className="modal-subtitle">{selected.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="icon-btn modal-close-btn"
                  aria-label="Close project details"
                  onClick={() => setSelected(null)}
                >
                  <Icon name="x" size={19} />
                </button>
              </div>

              <div className="modal-scroll-body">
                <div className="modal-media">
                  {selected.image ? (
                    <img src={selected.image} alt={selected.imageAlt} className="modal-img" />
                  ) : (
                    <AutomationPreview metricBadge={selected.metricBadge} />
                  )}
                </div>

                <p className="modal-desc">{selected.description}</p>

                <h4 className="modal-section-label mono">Key Highlights</h4>
                <ul className="timeline-highlights modal-highlights">
                  {selected.highlights.map((item) => (
                    <li key={item}>
                      <span className="highlight-marker" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="modal-section-label mono">Tech Stack</h4>
                <div className="tag-list">
                  {selected.stack.map((tech) => (
                    <span key={tech} className="tag mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-footer">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <span>Open Live Demo</span>
                    <Icon name="arrow-up-right" size={16} />
                  </a>
                )}
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Icon name="github" size={16} />
                    <span>View Source</span>
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-outline btn-sm modal-footer-close"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Projects;
