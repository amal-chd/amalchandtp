import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import "./styles/Navbar.css";
import { profile } from "../content/profile";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const shouldUseSmoother =
      window.matchMedia("(min-width: 1025px)").matches && !ScrollTrigger.isTouch;

    if (shouldUseSmoother) {
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.7,
        speed: 1.7,
        effects: true,
        autoResize: true,
        ignoreMobileResize: true,
      });
      smoother.scrollTop(0);
      smoother.paused(true);
    }

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024 && shouldUseSmoother) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          if (section) smoother.scrollTo(section, true, "top top");
        }
      });
    });
    if (shouldUseSmoother) {
      window.addEventListener("resize", () => {
        ScrollSmoother.refresh(true);
      });
    }
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          {profile.initials}
        </a>
        <button
          className="navbar-menu-btn"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((v) => !v)}
          data-cursor="disable"
          type="button"
        >
          <span />
          <span />
        </button>
        <ul>
          <li>
            <a className="nav-liquid" data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a className="nav-liquid" data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a className="nav-liquid" data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${isMenuOpen ? "mobile-menu-open" : ""}`}
      >
        <div className="mobile-menu-panel">
          <div className="mobile-menu-top">
            <div className="mobile-menu-brand">{profile.name}</div>
            <button
              className="mobile-menu-close"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              data-cursor="disable"
              type="button"
            >
              ×
            </button>
          </div>
          <div className="mobile-menu-links">
            <a href="#about" onClick={() => setIsMenuOpen(false)} data-cursor="disable">
              About
            </a>
            <a href="#work" onClick={() => setIsMenuOpen(false)} data-cursor="disable">
              Work
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} data-cursor="disable">
              Contact
            </a>
          </div>
          <div className="mobile-menu-cta">
            <a href={profile.cta.primaryUrl} target="_blank" data-cursor="disable">
              {profile.cta.primaryLabel}
            </a>
            <a href={profile.cta.secondaryUrl} data-cursor="disable">
              {profile.cta.secondaryLabel}
            </a>
          </div>
        </div>
        <button
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          onClick={() => setIsMenuOpen(false)}
          type="button"
        />
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
