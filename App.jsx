import React from "react";
import "./index.css";

export default function PersonalWebsite() {
  return (
    <div>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-flex">
          <a href="#hero" className="logo">Manendra</a>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#certificates">Certificates</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="hero container">
        <div className="hero-text">
          <h1>Hi — I’m <span className="highlight">Mallakuppam Manendra</span></h1>
          <p>Cybersecurity and full-stack development enthusiast. Skilled in penetration testing, SOC operations, and building secure systems. Currently exploring cloud security, compliance, and open-source contributions.</p>
          <a href="#projects" className="btn">See my work</a>
          <p className="small">📍 Tirupati, India • Open to internships & freelance</p>
        </div>
        <div className="hero-img">
          <img src="https://avatars.githubusercontent.com/u/175471173?v=4" alt="profile" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section container">
        <h2>About me</h2>
        <p>I am a passionate Computer Science and Engineering student with hands-on experience in cybersecurity, cloud security, application security, and compliance. Skilled in SOC operations, penetration testing, audit readiness, and source code analysis. Ranked Top 10 in NCSRC Hackathon. I have worked on multiple internships including Salesforce Developer Intern and Cyber Secured India Intern, contributing to system security and compliance documentation. With strong skills in Java, Python, React, Node.js, Express.js, and MongoDB, I aim to become a versatile Software Development Engineer and Cybersecurity expert.</p>
        <div className="links">
          <a href="mailto:manendram2364@gmail.com">📧 manendram2364@gmail.com</a>
          <span>📱 +91 6304733852</span>
          <a href="https://www.linkedin.com/in/manendram2364/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/ManendraM2364" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section container">
        <h2>Highlighted projects</h2>
        <div className="grid">
          <div className="card">
            <h3><a href="https://github.com/ManendraM2364/ProjectShakthi" target="_blank" rel="noreferrer">Project Shakti AI</a></h3>
            <p>AI-driven assistant providing wellness guidance with focus on mental health and self-care.</p>
          </div>
          <div className="card">
            <h3><a href="https://github.com/ManendraM2364/Airbnb" target="_blank" rel="noreferrer">Airbnb Clone</a></h3>
            <p>Full-stack e-commerce listing platform with Node.js, Express, and MongoDB.</p>
          </div>
          <div className="card">
            <h3><a href="https://github.com/ManendraM2364/Farm-App" target="_blank" rel="noreferrer">Farmer E-Commerce App</a></h3>
            <p>Empowering farmers to sell produce directly to customers with fair pricing.</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section container">
        <h2>Skills</h2>
        <div className="grid skills">
          <span>Python</span>
          <span>C</span>
          <span>Java</span>
          <span>MySQL</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>React</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>Cybersecurity</span>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section container">
        <h2>Education</h2>
        <ul>
          <li><strong>Mohan Babu University</strong> — Cyber Security in Computer Science (2022–Present), CGPA: 9.11/10</li>
          <li><strong>Sri Chaitanya Intermediate Education</strong> — MPC (2020–2022), Grade: 80.1/100</li>
          <li><strong>Prasanna Bharathi High School</strong> — (2019–2020), Grade: 92/100</li>
        </ul>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section container">
        <h2>Experience</h2>
        <ul>
          <li><strong>Cyber Secured India Intern</strong> (Mar–Jul 2024) — Led deployment of a new cybersecurity system, performed app security assessments, and supported compliance improvements.</li>
          <li><strong>Salesforce Developer Intern – Agentblazer Champion Program</strong> (Jun–Aug 2025) — Configured Salesforce CRM, worked on audit readiness, security questionnaires, and compliance docs.</li>
        </ul>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="section container">
        <h2>Certificates</h2>
        <ul>
          <li><a href="https://github.com/ManendraM2364/Markscard/blob/main/CSI.pdf" target="_blank" rel="noreferrer">Cyber Secured India Internship Certificate</a></li>
          <li><a href="https://github.com/ManendraM2364/Markscard/blob/main/SalesForce.pdf" target="_blank" rel="noreferrer">Salesforce Internship Certificate</a></li>
          <li><a href="https://github.com/ManendraM2364/Certificates/blob/main/Screenshot%202025-08-15%20233619.png" target="_blank" rel="noreferrer">Certified Ethical Hacker, EC-Council</a></li>
          <li><a href="https://github.com/ManendraM2364/Certificates/blob/main/114.jpg" target="_blank" rel="noreferrer">Google Cloud Study Jam Certificate</a></li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-flex">
          <div>© 2025 Mallakuppam Manendra</div>
          <div>
            <a href="mailto:manendram2364@gmail.com">   Email       </a>
            <span>+91 6304733852</span>
            <a href="https://github.com/ManendraM2364" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/manendram2364/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}