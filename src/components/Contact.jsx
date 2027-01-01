import { useState } from "react";
import { profile } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { Icon } from "./Icons";

const FORMSPREE_ENDPOINT = process.env.REACT_APP_FORMSPREE_URL || "";

const Contact = () => {
  const [sectionRef, isVisible] = useReveal();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.state !== "idle") setStatus({ state: "idle", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus({ state: "error", message: "Please fill in your name, email, and message." });
      return;
    }

    if (FORMSPREE_ENDPOINT) {
      setStatus({ state: "submitting", message: "Sending your message..." });
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });

        if (res.ok) {
          setStatus({
            state: "success",
            message: "Thanks for reaching out! I'll get back to you soon.",
          });
          setForm({ name: "", email: "", message: "" });
        } else {
          throw new Error("Form endpoint returned an error");
        }
      } catch {
        setStatus({
          state: "error",
          message: "Could not send directly. Please email me using the address on the left.",
        });
      }
      return;
    }

    // Fallback: open user's default mail client pre-filled with the message
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n- ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      state: "success",
      message: "Opening your email app with your message pre-filled. You can also copy my email directly!",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="container">
        <div className="contact-wrapper card">
          <div className="contact-left">
            <span className="section-kicker mono">05 / Contact</span>
            <h2 className="contact-title">
              Let&apos;s build something <span className="text-gradient">reliable together.</span>
            </h2>
            <p className="contact-desc">
              Looking for a Backend-focused Full Stack Developer or GenAI engineer with production experience? I&apos;d love to hear about the role or project.
            </p>

            <div className="contact-details">
              <div className="contact-row">
                <span className="contact-icon">
                  <Icon name="mail" size={18} />
                </span>
                <div className="contact-row-text">
                  <span className="contact-label mono">Email</span>
                  <a href={`mailto:${profile.email}`} className="contact-value">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn mono"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  <Icon name={copied ? "check" : "copy"} size={14} />
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-row">
                <span className="contact-icon">
                  <Icon name="phone" size={18} />
                </span>
                <div className="contact-row-text">
                  <span className="contact-label mono">Phone</span>
                  <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="contact-value">
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-icon">
                  <Icon name="map-pin" size={18} />
                </span>
                <div className="contact-row-text">
                  <span className="contact-label mono">Location</span>
                  <span className="contact-value">{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-bottom">
              <div className="contact-socials">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="GitHub"
                >
                  <Icon name="github" size={18} />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="LinkedIn"
                >
                  <Icon name="linkedin" size={18} />
                </a>
                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="Instagram"
                >
                  <Icon name="instagram" size={18} />
                </a>
              </div>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-secondary btn-sm"
              >
                <Icon name="download" size={15} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label mono">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label mono">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label mono">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, team, or project..."
                required
              />
            </div>

            {status.message && (
              <p
                className={`form-status ${status.state === "error" ? "is-error" : "is-success"}`}
                role="status"
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary form-submit"
              disabled={status.state === "submitting"}
            >
              <Icon name="send" size={16} />
              <span>{status.state === "submitting" ? "Sending..." : "Send Message"}</span>
            </button>

            {!FORMSPREE_ENDPOINT && (
              <p className="form-hint mono">
                Opens your default email client · zero third-party tracking
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
