import { capabilities, education, profile } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { Icon } from "./Icons";

const About = () => {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-head">
          <span className="section-kicker mono">01 / About &amp; Focus</span>
          <h2 className="section-title">
            Engineering systems built for <span className="text-gradient">production scale.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-story card">
            <div className="story-profile">
              <img
                src={profile.images.avatar}
                alt="Rishabh Raj avatar"
                className="story-avatar"
              />
              <div>
                <h3 className="story-name">{profile.name}</h3>
                <p className="story-meta mono">
                  {profile.specialization} · {profile.location}
                </p>
              </div>
            </div>

            <p className="story-body">{profile.summary}</p>

            <div className="story-divider" />

            <div className="edu-block">
              <div className="edu-heading">
                <Icon name="graduation" size={18} />
                <span>Education</span>
              </div>

              <div className="edu-list">
                {education.map((item) => (
                  <div key={item.degree} className="edu-item">
                    <div className="edu-row">
                      <strong>{item.degree}</strong>
                      <span className="mono edu-period">{item.period}</span>
                    </div>
                    <p className="edu-field">{item.field}</p>
                    <p className="edu-school">
                      {item.institution}, {item.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="capabilities-grid">
            {capabilities.map((cap, idx) => (
              <article
                key={cap.title}
                className="card capability-card"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="capability-icon">
                  <Icon name={cap.icon} size={20} />
                </div>
                <h3 className="capability-title">{cap.title}</h3>
                <p className="capability-desc">{cap.description}</p>
                <div className="tag-list">
                  {cap.tags.map((tag) => (
                    <span key={tag} className="tag mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
