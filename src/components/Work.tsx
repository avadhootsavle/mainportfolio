import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Tilt from "react-parallax-tilt";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      let translateX = 0;
      function setTranslateX() {
        const box = document.getElementsByClassName("work-box");
        const rectLeft = document
          .querySelector(".work-container")!
          .getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
        const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
        translateX =
          rect.width * box.length - (rectLeft + parentWidth) + padding;
      }

      setTranslateX();

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
          pinType: !ScrollTrigger.isTouch ? "transform" : "fixed",
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: -translateX,
        duration: 40,
        delay: 0.2,
      });

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    return () => mm.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <Tilt className="work-box" tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.1} scale={1.02} transitionSpeed={2000}>
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>Aequiitas Legalisis</h4>
                  <p>Corporate Website</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>React, Node.js, Express.js, MongoDB, Professional Design</p>
            </div>
            <WorkImage image="/images/placeholder.webp" alt="Aequiitas Legalisis Website" />
          </Tilt>
          <Tilt className="work-box" tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.1} scale={1.02} transitionSpeed={2000}>
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>Instagram Clone</h4>
                  <p>Full Stack Web Application</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>React, Node.js, Express.js, MongoDB, Material UI</p>
            </div>
            <WorkImage image="/images/placeholder.webp" alt="Instagram Clone Project" />
          </Tilt>
          <Tilt className="work-box" tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.1} scale={1.02} transitionSpeed={2000}>
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>Coming Soon</h4>
                  <p>Cybersecurity Project</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Advanced Security Tools, Python, JavaScript</p>
            </div>
            <WorkImage image="/assets/placeholder.webp" alt="Coming Soon Project" />
          </Tilt>
        </div>
      </div>
    </div>
  );
};

export default Work;
