import { metrics, profile } from "../data/portfolioData";
import { Icon } from "./Icons";

const Hero = () => {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-cyan" />
        <div className="hero-glow hero-glow-indigo" />
      </div>

      <div className="container hero-inner">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="status-pill">
              <span className="status-dot" />
              <span>{profile.availability}</span>
            </div>

            <p className="hero-eyebrow mono">
              {profile.role} · {profile.specialization}
            </p>

            <h1 className="hero-title">
              {profile.name}
              <span className="hero-title-sub">
                Building <span className="text-gradient">resilient backends</span> &amp; GenAI-powered web platforms.
              </span>
            </h1>

            <p className="hero-description">
              2 years of experience shipping hospitality SaaS platforms - from LLM-powered booking chatbots and multi-gateway payment pipelines to Redis-backed job queues and production REST APIs.
            </p>

            <div className="hero-stack mono" aria-label="Primary stack">
              <span>Node.js</span>
              <span className="stack-sep">/</span>
              <span>TypeScript</span>
              <span className="stack-sep">/</span>
              <span>Python</span>
              <span className="stack-sep">/</span>
              <span>PostgreSQL</span>
              <span className="stack-sep">/</span>
              <span>Redis</span>
              <span className="stack-sep">/</span>
              <span>LLMs</span>
            </div>

            <div className="hero-cta">
              <button type="button" className="btn btn-primary" onClick={scrollToProjects}>
                <span>Explore Work</span>
                <Icon name="arrow-right" size={17} />
              </button>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-secondary"
              >
                <Icon name="download" size={17} />
                <span>Download CV</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="social-chip"
              >
                <Icon name="github" size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="social-chip"
              >
                <Icon name="linkedin" size={17} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="social-chip"
              >
                <Icon name="mail" size={17} />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-glow" aria-hidden="true" />
              <div className="portrait-card">
                <div className="portrait-image-wrap">
                  <img
                    src={profile.images.portrait}
                    alt="Rishabh Raj portrait"
                    className="portrait-img"
                  />
                  <div className="portrait-vignette" aria-hidden="true" />
                </div>

                <div className="portrait-meta">
                  <div className="portrait-meta-top">
                    <span className="portrait-role">{profile.currentRole}</span>
                    <span className="portrait-badge mono">Live</span>
                  </div>
                  <div className="portrait-meta-sub mono">
                    <span>
                      <Icon name="map-pin" size={13} />
                      {profile.location}
                    </span>
                    <span>{profile.currentPeriod}</span>
                  </div>
                  <div className="portrait-chips mono" aria-label="Key production areas">
                    <span className="portrait-chip">
                      <span className="chip-indicator chip-cyan" />
                      <span>Adyen · FreedomPay · Shift4</span>
                    </span>
                    <span className="portrait-chip">
                      <span className="chip-indicator chip-indigo" />
                      <span>OpenAI · Groq · RAG</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-bar" aria-label="Career highlights">
          {metrics.map((item) => (
            <div key={item.label} className="metric-card">
              <span className="metric-value">{item.value}</span>
              <span className="metric-label">{item.label}</span>
              <span className="metric-detail">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
