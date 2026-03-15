import "./styles/Resume.css";
import "./styles/Navbar.css";
import "./styles/Contact.css";
import "./styles/SocialIcons.css";



const ResumeC = () => (
  <div id="projects">

    

    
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
              <h1 className="resume-name" style={{color:"#FF6262"}}>
                Projects
                {/* <br />
                SAVLE */}
              </h1>
              {/* <div className="resume-role">FULL STACK DEVELOPER</div> */}
            </div>
          </div>
          {/* <div className="resume-header-right">

            <div className="resume-contact-block">
              <div>Mumbai, Maharashtra<br />India</div>
              <div>7738357979</div>
              <div>avadhootsavle79@gmail.com</div>
            </div>
          </div> */}
        </div>
        <hr className="resume-hr" />

        {/* --- REST OF YOUR RESUME --- */}
        
        <section className="resume-section-block">
          
          
           <div className="resume-row">
            <div className="resume-date">Oct. 2025</div> {/* <-- You can change this date */}
            <div className="resume-job-block">
              <div className="resume-job-title">NETFLIX CLONE - FULL STACK PROJECT</div>
              <div className="resume-job-desc">Created a full-stack clone of the Netflix streaming platform, focusing on video streaming, content browsing, and user profiles.</div>
              <div className="resume-job-major">Major features:
                
                <ul>
                  
                  <li>Built a dynamic, browse-able content library using React and The Movie Database (TMDB) API.</li>
                  <li>Implemented user authentication for profile management and "My List" functionality.</li>
                  <li>Integrated a video player component for streaming movie trailers and content.</li>
                </ul>
              </div>
            </div>
          </div>
          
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
        {/* <section className="resume-section-block">
          <h2 className="resume-section-title">EDUCATION</h2>
          <div className="resume-row">
            <div className="resume-date">2025 - 2028</div>
            <div className="resume-job-block">
              <div className="resume-job-title">DIPLOMA IN INFORMATION TECHNOLOGY - BHAGUBHAI COLLEGE</div>
              <div className="resume-job-desc">Pursuing a comprehensive diploma focused on modern software development, database management, and computer science fundamentals.</div>
            </div>
          </div>
        </section> */}
        {/* <section className="resume-section-block">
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
        </section> */}
        
      </div>
    </div>

  </div>
);

export default ResumeC;