// import { useEffect, useRef } from "react";
// import "./styles/WhatIDo.css";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const WhatIDo = () => {
//   const containerRef = useRef<(HTMLDivElement | null)[]>([]);
//   const setRef = (el: HTMLDivElement | null, index: number) => {
//     containerRef.current[index] = el;
//   };

//   useEffect(() => {
//     if (ScrollTrigger.isTouch) {
//       containerRef.current.forEach((container) => {
//         if (container) {
//           container.classList.remove("what-noTouch");
//           container.addEventListener("click", () => handleClick(container));
//         }
//       });
//     }
//     return () => {
//       containerRef.current.forEach((container) => {
//         if (container) {
//           container.removeEventListener("click", () => handleClick(container));
//         }
//       });
//     };
//   }, []);

//   return (
//     <div className="whatIDO">
//       <div className="what-box">
//         <h2 className="title">
//           <span className="hat-h2">WHAT </span>
//           <div>
//             I<br></br><span className="do-h2" style={"color: #ff6262"} > DO</span>
//           </div>
//         </h2>
//       </div>

//       <div className="what-box">
//         <div className="what-box-in">
//           {/* DEVELOP */}
//           <div className="what-content what-noTouch" ref={(el) => setRef(el, 0)}>
//             <div className="what-border1">
//               <svg height="100%">
//                 <line
//                   x1="0"
//                   y1="0"
//                   x2="100%"
//                   y2="0"
//                   stroke="white"
//                   strokeWidth="2"
//                   strokeDasharray="6,6"
//                 />
//                 <line
//                   x1="0"
//                   y1="100%"
//                   x2="100%"
//                   y2="100%"
//                   stroke="white"
//                   strokeWidth="2"
//                   strokeDasharray="6,6"
//                 />
//               </svg>
//             </div>
//             <div className="what-corner"></div>
//             <div className="what-content-in">
//               <h3>DEVELOP</h3>
//               <h4>Description</h4>
//               <p>
//                 I build modern, responsive web apps using React, Next.js, Tailwind, Firebase, and Node.js — focused on smooth UI/UX, performance, and brand-driven functionality.
//               </p>
//               <h5>Skillset & tools</h5>
//               <div className="what-content-flex">
//   <div className="what-tags">React</div>
//   <div className="what-tags">Next.js</div>
//   <div className="what-tags">Tailwind</div>
//   <div className="what-tags">Firebase</div>
//   <div className="what-tags">Node.js</div>
// </div>

//               <div className="what-arrow"></div>
//             </div>
//           </div>

//           {/* DESIGN */}
//           {/* <div className="what-content what-noTouch" ref={(el) => setRef(el, 1)}>
//             <div className="what-border1">
//               <svg height="100%">
//                 <line
//                   x1="0"
//                   y1="100%"
//                   x2="100%"
//                   y2="100%"
//                   stroke="white"
//                   strokeWidth="2"
//                   strokeDasharray="6,6"
//                 />
//               </svg>
//             </div>
//             <div className="what-corner"></div>
//             <div className="what-content-in">
//               <h3>DESIGN</h3>
//               <h4>Description</h4>
//               <p>
//                 I design creative, minimalist, and high-impact visuals — from brand
//                 identities to full-scale web UI/UX systems. My design work spans
//                 across brands like <b>Kalakaari Kueens</b> (digital design studio),
//                 <b>Rav’s Pet Kitchen</b> (pet-food brand), and
//                 <b>KALKULUS SECURYTAS</b> (cybersecurity identity). Each project
//                 reflects strategy, storytelling, and emotional design.
//               </p>
//               <h5>Skillset & tools</h5>
//               <div className="what-content-flex">
//                 <div className="what-tags">Adobe XD</div>
//                 <div className="what-tags">Figma</div>
//                 <div className="what-tags">Photoshop</div>
//                 <div className="what-tags">Illustrator</div>
//                 <div className="what-tags">Blender</div>
//                 <div className="what-tags">3D Modelling</div>
//                 <div className="what-tags">Motion Design</div>
//                 <div className="what-tags">Brand Identity</div>
//               </div>
//               <div className="what-arrow"></div>
//             </div>
//           </div> */}

//           {/* CYBERSECURITY */}
//           <div className="what-content what-noTouch" ref={(el) => setRef(el, 2)}>
//             <div className="what-border1">
//               <svg height="100%">
//                 <line
//                   x1="0"
//                   y1="0"
//                   x2="100%"
//                   y2="0"
//                   stroke="white"
//                   strokeWidth="2"
//                   strokeDasharray="6,6"
//                 />
//               </svg>
//             </div>
//             <div className="what-corner"></div>
//             <div className="what-content-in">
//               <h3>CYBERSECURITY</h3>
//               <h4>Description</h4>
//               <p>
//                As the founder of <b>KALKULUS SECURYTAS</b>, I explore ethical hacking and penetration testing, using CEH v13 tools to identify vulnerabilities and secure web applications.
//               </p>
//               <h5>Skillset & tools</h5>
//               <div className="what-content-flex">
//   <div className="what-tags">CEH v13</div>
//   <div className="what-tags">Burp Suite</div>
//   <div className="what-tags">Metasploit</div>
//   <div className="what-tags">Nmap</div>
//   <div className="what-tags">Wireshark</div>
//   <div className="what-tags">Kali Linux</div>
// </div>

//               <div className="what-arrow"></div>
//             </div>
//           </div>

//           {/* ENTREPRENEURSHIP */}
//           {/* <div className="what-content what-noTouch" ref={(el) => setRef(el, 3)}>
//             <div className="what-border1">
//               <svg height="100%">
//                 <line
//                   x1="0"
//                   y1="100%"
//                   x2="100%"
//                   y2="100%"
//                   stroke="white"
//                   strokeWidth="2"
//                   strokeDasharray="6,6"
//                 />
//               </svg>
//             </div>
//             <div className="what-corner"></div>
//             <div className="what-content-in">
//               <h3>ENTREPRENEURSHIP</h3>
//               <h4>Description</h4>
//               <p>
//                 I lead multiple startups and brand concepts — from design studios
//                 to tech-driven pet brands. My ventures focus on creativity,
//                 digital identity, and innovative product experiences.
//                 Each project blends business strategy with visual storytelling.
//               </p>
//               <h5>Brands & ventures</h5>
//               <div className="what-content-flex">
//                 <div className="what-tags">Rav’s Pet Kitchen</div>
//                 <div className="what-tags">Kalakaari Kueens</div>
//                 <div className="what-tags">KALKULUS SECURYTAS</div>
//                 <div className="what-tags">Aequiitas Legalisis</div>
//               </div>
//               <div className="what-arrow"></div>
//             </div>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhatIDo;

// function handleClick(container: HTMLDivElement) {
//   container.classList.toggle("what-content-active");
//   container.classList.remove("what-sibling");
//   if (container.parentElement) {
//     const siblings = Array.from(container.parentElement.children);
//     siblings.forEach((sibling) => {
//       if (sibling !== container) {
//         sibling.classList.remove("what-content-active");
//         sibling.classList.toggle("what-sibling");
//       }
//     });
//   }
// }



import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<HTMLDivElement[]>([]);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    if (el) containerRef.current[index] = el;
  };

  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;

    // Define a single reusable handler so we can remove it later
    const clickHandlers = new Map();

    containerRef.current.forEach((container) => {
      if (container) {
        container.classList.remove("what-noTouch");
        const handler = () => handleClick(container);
        clickHandlers.set(container, handler);
        container.addEventListener("click", handler);
      }
    });

    // Cleanup event listeners
    return () => {
      containerRef.current.forEach((container) => {
        const handler = clickHandlers.get(container);
        if (container && handler) {
          container.removeEventListener("click", handler);
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          <span className="hat-h2">WHAT </span>
          <div>
            I
            <br />
            <span className="do-h2" style={{ color: "#ff6262" }}>
              DO
            </span>
          </div>
        </h2>
      </div>

      <div className="what-box">
        <div className="what-box-in">
          {/* DEVELOP */}
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 0)}>
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>

            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>DEVELOP</h3>
              <h4>Description</h4>
              <p>
                I build modern, responsive web apps using React, Next.js,
                Tailwind, Firebase, and Node.js — focusing on performance,
                smooth UI/UX, and brand-driven design.
              </p>
              <h5>Skillset & Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">React</div>
                <div className="what-tags">Next.js</div>
                <div className="what-tags">Tailwind</div>
                <div className="what-tags">Firebase</div>
                <div className="what-tags">Node.js</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* CYBERSECURITY */}
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 1)}>
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>CYBERSECURITY</h3>
              <h4>Description</h4>
              <p>
                As the founder of <b>KALKULUS SECURYTAS</b>, I explore ethical
                hacking and penetration testing, using CEH v13 tools to identify
                vulnerabilities and secure web applications.
              </p>
              <h5>Skillset & Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">CEH v13</div>
                <div className="what-tags">Burp Suite</div>
                <div className="what-tags">Metasploit</div>
                <div className="what-tags">Nmap</div>
                <div className="what-tags">Wireshark</div>
                <div className="what-tags">Kali Linux</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);
    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
