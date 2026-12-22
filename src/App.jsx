
import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>MyPortfolio</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="home">
        <h1>Hello, I'm <span>Nitish</span></h1>
        <h2>Student & Aspiring Developer</h2>
        <p>
          I am passionate about programming and web development.
        </p>
        <a href="#contact" className="btn">Contact Me</a>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hi, I'm Nitish chary, a B.Tech student at Sreenidhi University passionate about technology and coding. Skilled in Python, HTML, CSS, Python and C, I enjoy building real-world solutions. I constantly explore modern tools, AI concepts, and creative problem-solving. Currently focusing on AI and software development, I develop personal projects to strengthen my technical expertise.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>My Skills</h2>
        <div className="skills">
          <div>C</div>
          <div>Python</div>
          <div>HTML</div>
          <div>CSS</div>
          
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>My Projects</h2>
        <div className="projects">
          <div className="project-card">
            <h3>Personal Portfolio</h3>
            <p>A personal website developed using React and CSS.</p>
          </div>

          <div className="project-card">
            <h3>AI Traffic Violation Detection</h3>
            <p>
              An AI-based project to detect vehicles and
              visible traffic violations in recorded videos.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Email: gnitishchary@gmail.com</p>
        <p>Location: Hyderabad, India</p>
        <p>
          LinkedIn: <a href="https://www.linkedin.com/in/nitish-chary-g-1a3504381/"
          target="_blank" rel="noreferrer">Visit Profile</a>
        </p>
      </section>

      <footer>
        <p>© 2026 Nitish | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
