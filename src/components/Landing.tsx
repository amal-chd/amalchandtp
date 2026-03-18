import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { profile } from "../content/profile";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Namaste! I'm</h2>
            <h1>
              AMAL
              <br />
              <span>CHAND</span>
            </h1>
          </div>
          <div className="landing-info">
            <div className="landing-info-card">
              <p className="landing-info-tag">Founder-led studio</p>
              <h3>{profile.headline}</h3>
              <div className="landing-pill-row">
                <div className="landing-pill landing-pill-primary">
                  <span>Design</span>
                  <span>Build</span>
                </div>
                <div className="landing-pill landing-pill-ghost">
                  <span>Ship</span>
                  <span>Grow</span>
                </div>
              </div>
              <div className="landing-info-words">
                <h2 className="landing-info-h2">
                  <div className="landing-h2-1">Design</div>
                  <div className="landing-h2-2">Build</div>
                </h2>
                <h2>
                  <div className="landing-h2-info">Ship</div>
                  <div className="landing-h2-info-1">Grow</div>
                </h2>
              </div>
            </div>
          </div>
        </div>
        <div className="landing-cta" data-cursor="disable">
          <a className="landing-cta-primary" href={profile.cta.primaryUrl}>
            {profile.cta.primaryLabel}
          </a>
          <a className="landing-cta-secondary" href={profile.cta.secondaryUrl}>
            {profile.cta.secondaryLabel}
          </a>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
