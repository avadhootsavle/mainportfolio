import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";
import logoMain from '../assets/logo-main.png';
// import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);
export let smoother: any;

const Navbar = () => {
  // const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    // Simple smooth scroll without ScrollSmoother
    smoother = {
      scrollTop: (value: number) => {
        window.scrollTo({ top: value, behavior: 'smooth' });
      },
      paused: (_value: boolean) => {
        // No-op for compatibility
      },
      scrollTo: (target: string, _smooth: boolean, _align: string) => {
        const element = document.querySelector(target) as HTMLElement;
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollTrigger.refresh();
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <img src={logoMain} alt="Kalkulus Securytas Logo" className="navbar-logo" />
          <span className="navbar-text">KALKULUS SECURYTAS</span>
        </a>
        <a
          href="mailto:avadhootsavle79@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          avadhootsavle79@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              {/* <HoverLinks text="ABOUT" /> */}
              ABOUT
            </a>
          </li>
          <li>
            <a data-href="#projects" href="#projects">
              {/* <HoverLinks text="PROJECTS" /> */}
              PROJECTS
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              {/* <HoverLinks text="CONTACT" /> */}
              CONTACT
            </a>
          </li>
          
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
