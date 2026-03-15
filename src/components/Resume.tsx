import "./styles/Resume.css";
import "./styles/Navbar.css";
import "./styles/Contact.css";
import "./styles/SocialIcons.css";
import NavbarC from "./NavbarC";
import SocialIconsC from "./SociallconsC";
import certificateImg from "../assets/Certificate.png";



const Resume = () => (
  <>
    <NavbarC />
    
    <SocialIconsC />
    
    <div className="resume-dark">
      <div className="resume-card">
        <div className="resume-header">
          <div className="resume-header-left">
            {/* <div className="resume-photo" >
              <img 
  src="/src/assets/resume-img.png"  
  alt="Avadhoot Savle" 
  style={{ height: '120px', width: '125px' }}  // <-- 1. Correct syntax, 2. Fixed width
/>
            </div> */}
            <div className="resume-name-block">
              <h1 className="resume-name">
                AVADHOOT
                <br />
                SAVLE
              </h1>
              <div className="resume-role">FULL STACK DEVELOPER</div>
            </div>
          </div>
          <div className="resume-header-right">
            
            {/* --- V V V --- NEW BUTTON ADDED HERE --- V V V --- */}
            
            {/* --- ^ ^ ^ --- NEW BUTTON ADDED HERE --- ^ ^ ^ --- */}

            <div className="resume-contact-block">
              <div>Mumbai, Maharashtra<br />India</div>
              <div>7738357979</div>
              <div>avadhootsavle79@gmail.com</div>
            </div>
          </div>
        </div>
        <hr className="resume-hr" />

        {/* --- REST OF YOUR RESUME --- */}
        
        <section className="resume-section-block">
          <h2 className="resume-section-title">PROJECTS</h2>
          {/* ... project rows ... */}
           <div className="resume-row">
            <div className="resume-date">May 2025</div>
            <div className="resume-job-block">
              <div className="resume-job-title">SPOTIFY CLONE - FULL STACK PROJECT</div>
              <div className="resume-job-desc">Developed a full-stack web application replicating the core functionalities of Spotify, including music discovery, playback, and user library management.</div>
              <div className="resume-job-major">Major features:
                <ul>
                  <li>Integrated Spotify Web API for real-time track, album, and artist data.</li>
                  <li>Implemented user authentication and playlist management using Node.js and MongoDB.</li>
                  <li>Built a responsive, high-fidelity user interface with React.js.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="resume-row">
            <div className="resume-date">Dec. 2024</div>
            <div className="resume-job-block">
              <div className="resume-job-title">INSTAGRAM CLONE - FULL STACK PROJECT</div>
              <div className="resume-job-desc">Built a web application mimicking Instagram's core social features, focusing on user interaction and media handling.</div>
              <div className="resume-job-major">Major features:
                <ul>
                  <li>Engineered file upload capabilities for user posts and profile pictures.</li>
                  <li>Developed a real-time feed and commenting system using React and a Node.js backend.</li>
                  <li>Designed a mobile-first, responsive UI for a seamless experience on all devices.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="resume-section-block">
          <h2 className="resume-section-title">EXPERIENCE</h2>
          <div className="resume-row">
            <div className="resume-date">Feb 2025 - May 2025</div>
            <div className="resume-job-block">
              <div className="resume-job-title">FREELANCE FULL-STACK DEVELOPER</div>
              <div className="resume-job-desc">Delivered responsive web apps and landing pages for small businesses, focused on performance and clean UI.</div>
              <div className="resume-job-major">Highlights:
                <ul>
                  <li>Built React frontends with reusable components and optimized page load times.</li>
                  <li>Integrated Node.js APIs for forms, authentication, and data handling.</li>
                  <li>Deployed projects with SSL, custom domains, and basic SEO setup.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="resume-row">
            <div className="resume-date">6 Dec 2025</div>
            <div className="resume-job-block">
              <div className="resume-job-title">HACKATHON WINNER - 1ST PLACE (TEAM)</div>
              <div className="resume-job-desc">
                Built "BloodLink" with two teammates in Team Ignite Heros as 1st-year IT students; won 1st prize at the hackathon hosted by St. Arnolds Night Degree College of Arts and Commerce.
              </div>
              <div className="resume-job-desc">
                BloodLink connects donors and recipients quickly through location-based matching and emergency requests, helping hospitals and communities respond faster to urgent blood needs.
              </div>
              <div className="resume-job-major">Highlights:
                <ul>
                  <li>Shipped a working MVP under time pressure with clear problem framing and demo flow.</li>
                  <li>Collaborated on feature ownership, integration, and final presentation.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="resume-section-block">
          <h2 className="resume-section-title">EDUCATION</h2>
          <div className="resume-row">
            <div className="resume-date">2025 - 2028</div>
            <div className="resume-job-block">
              <div className="resume-job-title">DIPLOMA IN INFORMATION TECHNOLOGY - BHAGUBHAI COLLEGE</div>
              <div className="resume-job-desc">Pursuing a comprehensive diploma focused on modern software development, database management, and computer science fundamentals.</div>
            </div>
          </div>
        </section>
        <section className="resume-section-block">
          <h2 className="resume-section-title">SKILLS</h2>
          <ul className="resume-skill-list">
            <li>Certified Ethical Hacker</li>
            <li>React.js</li>
            <li>Node.js</li>
            <li>MongoDB</li>
            <li>JavaScript</li>
            <li>HTML/CSS</li>
            <li>Git</li>
            <li>C Programming</li>
          </ul>
        </section>
        <section className="resume-section-block">
          <h2 className="resume-section-title">CERTIFICATIONS</h2>
          <div className="resume-certificate">
            <img
              src={certificateImg}
              alt="Hackathon first place certificate"
              className="resume-certificate-image"
            />
            <div className="resume-certificate-caption">Hackathon Winner - 1st Place (Team)</div>
          </div>
        </section>
      </div>
    </div>
    {/* <Contact /> */}
  </>
);

export default Resume;
