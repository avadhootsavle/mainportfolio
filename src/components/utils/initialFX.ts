import { FreeSplitText } from "../../utils/freeSplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const elements = document.querySelectorAll(".landing-info h3, .landing-intro h2, .landing-intro h1");
  const landingText: any = { chars: [] };
  elements.forEach(el => {
    const split = new FreeSplitText(el as HTMLElement, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    landingText.chars.push(...split.chars);
  });
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  let TextProps = { type: "chars,lines", linesClass: "split-h2" };

  const landingText2El = document.querySelector(".landing-h2-info");
  if (landingText2El) {
    const landingText2 = new FreeSplitText(landingText2El as HTMLElement, TextProps);
    gsap.fromTo(
      landingText2.chars,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.2,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.3,
      }
    );
  }

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const landingText3El = document.querySelector(".landing-h2-info-1");
  const landingText4El = document.querySelector(".landing-h2-1");
  const landingText5El = document.querySelector(".landing-h2-2");

  if (landingText2El && landingText3El) {
    const landingText2 = new FreeSplitText(landingText2El as HTMLElement, TextProps);
    const landingText3 = new FreeSplitText(landingText3El as HTMLElement, TextProps);
    LoopText(landingText2, landingText3);
  }

  if (landingText4El && landingText5El) {
    const landingText4 = new FreeSplitText(landingText4El as HTMLElement, TextProps);
    const landingText5 = new FreeSplitText(landingText5El as HTMLElement, TextProps);
    LoopText(landingText4, landingText5);
  }
}

function LoopText(Text1: FreeSplitText, Text2: FreeSplitText) {
  var tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}
