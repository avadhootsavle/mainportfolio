import { useEffect, useState } from "react";
import "./styles/Loader.css";
import { useLoading } from "../context/LoadingProvider";
import Marquee from "react-fast-marquee";

const Loader = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [stage, setStage] = useState<"loading" | "welcome" | "done">("loading");

  useEffect(() => {
    if (percent >= 100 && stage === "loading") {
      setStage("welcome");
      setTimeout(() => setStage("done"), 1800);
      setTimeout(() => setIsLoading(false), 2500);
    }
  }, [percent, stage, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <div className={`loading-screen ${stage === "done" ? "fade-out" : ""}`}>
      <div className="loading-header">
        <h2 className="loader-title">KALKULUS&nbsp;SECURYTAS</h2>
      </div>

      <div className="loading-progress-wrap" onMouseMove={handleMouseMove}>
        <div
          className={`loading-circle ${
            stage === "welcome" ? "complete" : "in-progress"
          }`}
        >
          {stage === "loading" && <p>Loading {percent}%</p>}
          {stage === "welcome" && <p>Welcome</p>}
        </div>
      </div>

      <div className="loading-marquee">
        <Marquee speed={70} gradient={false}>
          <span> CYBERSECURITY&nbsp;&nbsp;</span>
          <span> DEVELOPMENT&nbsp;&nbsp;</span>
          <span> DESIGN&nbsp;&nbsp;</span>
          <span> AI&nbsp;&nbsp;</span>
          <span> TECHNOLOGY&nbsp;&nbsp;</span>
        </Marquee>
      </div>
    </div>
  );
};

export default Loader;
