import {
  FaBehance,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";
import { profile } from "../content/profile";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const initialRect = elem.getBoundingClientRect();
      let mouseX = initialRect.width / 2;
      let mouseY = initialRect.height / 2;
      let currentX = 0;
      let currentY = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
      };

      const onMouseLeave = () => {
        const rect = elem.getBoundingClientRect();
        mouseX = rect.width / 2;
        mouseY = rect.height / 2;
      };

      elem.addEventListener("mousemove", onMouseMove);
      elem.addEventListener("mouseleave", onMouseLeave);

      updatePosition();

      return () => {
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
      };
    });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href={profile.social.github} target="_blank" rel="noreferrer noopener">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer noopener">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href={profile.social.x} target="_blank" rel="noreferrer noopener">
            <FaXTwitter />
          </a>
        </span>
        <span>
          <a
            href={profile.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
          >
            <FaInstagram />
          </a>
        </span>
        <span>
          <a href={profile.social.behance} target="_blank" rel="noreferrer noopener">
            <FaBehance />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href={profile.cta.primaryUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        <HoverLinks text="LET'S TALK" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
