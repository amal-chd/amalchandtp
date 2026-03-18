import "./styles/About.css";
import { profile } from "../content/profile";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          {profile.summary}
        </p>
        <div className="about-highlights" data-cursor="disable">
          {profile.highlights.map((h) => (
            <div className="about-pill" key={h.label}>
              <div className="about-pill-label">{h.label}</div>
              <div className="about-pill-value">{h.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
