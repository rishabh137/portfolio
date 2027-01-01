import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolioData";
import { Icon } from "./Icons";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = "top";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className={`navbar-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar">
        <button
          type="button"
          className="brand"
          onClick={() => scrollToSection("top")}
          aria-label="Go to top"
        >
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-name">
            {profile.name}
            <span className="brand-dot">.</span>
          </span>
        </button>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${activeSection === link.id ? "is-active" : ""}`}
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="btn btn-sm btn-outline"
          >
            <Icon name="download" size={15} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? "x" : "menu"} size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`mobile-backdrop ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-head">
          <span className="brand-name">
            {profile.name}
            <span className="brand-dot">.</span>
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        <nav className="mobile-nav-list">
          {navLinks.map((link, idx) => (
            <button
              key={link.id}
              type="button"
              className={`mobile-nav-link ${activeSection === link.id ? "is-active" : ""}`}
              onClick={() => scrollToSection(link.id)}
            >
              <span className="mono-index">0{idx + 1}</span>
              <span>{link.label}</span>
            </button>
          ))}
        </nav>

        <a
          href={profile.resumeUrl}
          download={profile.resumeFileName}
          className="btn btn-primary mobile-resume-btn"
          onClick={() => setMenuOpen(false)}
        >
          <Icon name="download" size={16} />
          <span>Download Resume</span>
        </a>
      </aside>
    </header>
  );
};

export default Navbar;
