import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { profile } from "../content/profile";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="footer-cta" data-cursor="disable">
          <div className="footer-cta-left">
            <h3>Let’s work together</h3>
            <p>
              I design & build bold, high-converting websites and web apps — fast.
              If you’re hiring or have a project, let’s talk.
            </p>
          </div>
          <div className="footer-cta-right">
            <a
              className="footer-cta-primary"
              href={profile.cta.primaryUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              {profile.cta.primaryLabel} <MdArrowOutward />
            </a>
            <a className="footer-cta-secondary" href={profile.cta.secondaryUrl}>
              {profile.cta.secondaryLabel}
            </a>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-grid-inner">
            <div className="contact-box">
            <h4>Contact</h4>
            <p>
              <a href={`mailto:${profile.email}`} data-cursor="disable">
                {profile.email}
              </a>
            </p>
            <h4>WhatsApp</h4>
            <p>
              <a href={profile.whatsapp.url} data-cursor="disable" target="_blank">
                {profile.whatsapp.label} <MdArrowOutward />
              </a>
            </p>
          </div>
            <div className="contact-box">
            <h4>Social</h4>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href={profile.social.x}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Twitter <MdArrowOutward />
            </a>
            <a
              href={profile.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
            </div>
            <div className="contact-box">
            <h2 className="footer-brand">
              {profile.name}
              <span className="footer-badge">Available for hire</span>
            </h2>
            <p className="footer-small">
              Based in {profile.location}. Building with design, speed, and
              business impact.
            </p>
            <h5 className="footer-copy">
              <MdCopyright /> {new Date().getFullYear()} • {profile.name}
            </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
