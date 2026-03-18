import "./styles/Career.css";
import { profile } from "../content/profile";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {profile.experience.map((item) => (
            <div className="career-info-box" key={item.title}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.title}</h4>
                  <h5>{item.org}</h5>
                </div>
                <h3>{item.when}</h3>
              </div>
              <p>{item.points.join(" ")}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
