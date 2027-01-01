import { profile } from "../data/portfolioData";
import { Icon } from "./Icons";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="brand-mark brand-mark-sm">{profile.initials}</span>
          <p className="footer-copy">
            &copy; {year} {profile.name} · {profile.role} ({profile.specialization})
          </p>
        </div>

        <button
          type="button"
          className="back-to-top mono"
          onClick={scrollTop}
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <Icon name="arrow-up" size={14} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
