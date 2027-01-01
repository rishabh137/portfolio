import { experience } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { Icon } from "./Icons";

const Experience = () => {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section section-alt reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-head">
          <span className="section-kicker mono">02 / Experience</span>
          <h2 className="section-title">
            Where I&apos;ve shipped <span className="text-gradient">production code.</span>
          </h2>
          <p className="section-subtitle">
            Hands-on backend, GenAI, payments, and automation ownership across a live hospitality SaaS platform.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article key={`${job.company}-${job.role}`} className="timeline-item">
              <div className={`timeline-node ${job.current ? "is-current" : ""}`} aria-hidden="true" />

              <div className="card timeline-card">
                <div className="timeline-head">
                  <div>
                    <div className="timeline-title-row">
                      <h3 className="timeline-role">{job.role}</h3>
                      {job.current && <span className="current-badge mono">Current</span>}
                    </div>
                    <p className="timeline-company">
                      <span>{job.company}</span>
                      <span className="dot-sep" aria-hidden="true">·</span>
                      <span className="timeline-loc">
                        <Icon name="map-pin" size={14} />
                        {job.location}
                      </span>
                    </p>
                  </div>

                  <div className="timeline-meta">
                    <span className="period-pill mono">{job.period}</span>
                    <span className="type-label mono">{job.type}</span>
                  </div>
                </div>

                <p className="timeline-summary">{job.summary}</p>

                <ul className="timeline-highlights">
                  {job.highlights.map((item) => (
                    <li key={item.lead}>
                      <span className="highlight-marker" aria-hidden="true" />
                      <div>
                        <strong>{item.lead}:</strong> {item.text}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="tag-list timeline-tags">
                  {job.stack.map((tech) => (
                    <span key={tech} className="tag mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
