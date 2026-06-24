import "./App.css";

function App() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Hi, I'm <span>Vidhya</span> 👋
          </h1>

          <h2>Software Developer Aspirant</h2>

          <p>
            3rd Year Electronics and Instrumentation Engineering Student at
            Kongu Engineering College. Passionate about Full Stack Development,
            Problem Solving, and Building Real-World Applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a
              href="mailto:vidhyajagadeesan79@gmail.com"
              className="btn btn-outline"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <h2 className="section-title">About Me</h2>

        <p className="about-text">
          I am an aspiring software developer with knowledge in React,
          JavaScript, Node.js, Express.js, MongoDB, Java, Python, and C.
          I enjoy learning new technologies and building full-stack web
          applications.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <h2 className="section-title">Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">Express.js</div>
          <div className="skill-card">MongoDB</div>
          <div className="skill-card">Java</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">C</div>
          <div className="skill-card">Git</div>
          <div className="skill-card">GitHub</div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          <div className="project-card">
            <h3>Language Learner App</h3>
            <p>
              MERN stack application for learning multiple languages with
              progress tracking and quizzes.
            </p>
          </div>

          <div className="project-card">
            <h3>Courier Management System</h3>
            <p>
              Full stack application to manage courier details, tracking and
              delivery status.
            </p>
          </div>

          <div className="project-card">
            <h3>Attendance Management System</h3>
            <p>
              React and Node.js based attendance tracking application with
              backend integration.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <h2 className="section-title">Education</h2>

        <div className="project-card">
          <h3>Kongu Engineering College</h3>
          <p>B.E Electronics and Instrumentation Engineering</p>
          <p>CGPA: 7.77</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <h2 className="section-title">Contact</h2>

        <p>Email: vidhyajagadeesan79@gmail.com</p>
        <p>Location: Erode, Tamil Nadu</p>

        <div className="contact-links">
          <a href="mailto:vidhyajagadeesan79@gmail.com">Email</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Vidhya | Portfolio Website</p>
      </footer>
    </>
  );
}

export default App;