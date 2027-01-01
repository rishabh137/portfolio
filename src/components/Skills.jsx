import { skillGroups } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { Icon } from "./Icons";

const Skills = () => {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section section-alt reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="section-head">
          <span className="section-kicker mono">04 / Technical Stack</span>
          <h2 className="section-title">
            Tools &amp; technologies I <span className="text-gradient">work with.</span>
          </h2>
          <p className="section-subtitle">
            Focused on backend architecture, GenAI integrations, reliable data stores, and modern web frameworks.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, idx) => (
            <article
              key={group.title}
              className="card skill-card"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="skill-card-head">
                <div className="skill-icon">
                  <Icon name={group.icon} size={18} />
                </div>
                <h3 className="skill-title">{group.title}</h3>
              </div>

              <div className="skill-pill-wrap">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
