
const skills = [
  {
    category: "Programming Languages",
    items: ["Java", "Python", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["Spring Boot", "React.js", "Node.js", "Express.js"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    category: "Tools & Concepts",
    items: ["Git", "GitHub", "REST APIs", "OOP", "DBMS", "CRUD"],
  },
];

const projects = [
  {
    number: "01",
    title: "Payment Gateway Platform",
    category: "BACKEND DEVELOPMENT",
    status: "In Development",
    description:
      "Developing a payment gateway application using Java, Spring Boot and PostgreSQL. Working on REST APIs and database operations for managing payment records, while exploring payment status management.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "REST APIs"],
    github: "https://github.com/Atharva7804",
  },
  {
    number: "02",
    title: "Cyberbullying and Hate Speech Detection",
    category: "PYTHON & MACHINE LEARNING",
    status: "Developed",
    description:
      "Developed a text classification project to identify cyberbullying and hate speech in social media text. Used text preprocessing techniques and created a Streamlit interface to display classification results.",
    tech: ["Python", "NLP", "Text Processing", "Streamlit"],
    github: "https://github.com/Atharva7804",
  },
];

const education = [
  {
    degree: "B.Tech – Computer Engineering",
    institution: "Pillai College of Engineering",
    period: "2022 – 2026",
    result: "CGPA: 8.6",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "St. Mary's Junior College, Vashi",
    period: "2020 – 2022",
    result: "74%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Vivekanand Sankul, Sanpada",
    period: "2019 – 2020",
    result: "88.80%",
  },
];

const certifications = [
  "Java and Spring Boot Development – Udemy",
  "Full Stack Web Development Bootcamp – Udemy",
];

const linkedin =
  "https://www.linkedin.com/in/atharva-morajkar/";

const github = "https://github.com/Atharva7804";

const email = "morajkaratharva@gmail.com";

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          atharva<span>.dev</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">☰</summary>
          <div className="mobile-menu-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </details>

        <a href="#contact" className="nav-cta">
          Let's Connect <span>↗</span>
        </a>
      </nav>

      {/* HERO */}
      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            COMPUTER ENGINEERING GRADUATE
          </div>

          <p className="eyebrow">
            HELLO, I'M ATHARVA RAJENDRA MORAJKAR
          </p>

          <h1>
            Building digital
            <br />
            experiences with
            <br />
            <span className="gradient-text">
              code & creativity.
            </span>
          </h1>

          <p className="hero-description">
            An aspiring Software Developer with internship
            experience in web application development.
            Interested in Java, Spring Boot, React.js,
            REST APIs and database technologies.
            Passionate about learning and building
            meaningful software solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <span>↗</span>
            </a>

            <a href="/resume.pdf" download className="secondary-btn">
              Download Resume ↓
            </a>
          </div>

          <div className="hero-socials">
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LINKEDIN ↗
            </a>
            <span className="social-divider" />
            <a href={github} target="_blank" rel="noopener noreferrer">
              GITHUB ↗
            </a>
            <span className="social-divider" />
            <span>SOFTWARE DEVELOPER</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow glow-one" />
          <div className="glow glow-two" />

          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>atharva.java</span>
              <span>●</span>
            </div>

            <div className="code-body">
              <p>
                <span className="code-purple">public class</span>{" "}
                Developer {"{"}
              </p>
              <p className="indent">
                <span className="code-purple">String</span>{" "}
                name = <span className="code-green">"Atharva"</span>;
              </p>
              <p className="indent">
                <span className="code-purple">String</span>{" "}
                degree = <span className="code-green">"Computer Engineering"</span>;
              </p>
              <p className="indent">
                <span className="code-purple">String[]</span>{" "}
                skills = {"{"}
              </p>
              <p className="indent double-indent">
                <span className="code-green">"Java"</span>,{" "}
                <span className="code-green">"Spring Boot"</span>,
              </p>
              <p className="indent double-indent">
                <span className="code-green">"React"</span>,{" "}
                <span className="code-green">"SQL"</span>
              </p>
              <p className="indent">{"}"};</p>
              <p className="indent">
                <span className="code-purple">double</span>{" "}
                cgpa = <span className="code-blue">8.6</span>;
              </p>
              <p>{"}"}</p>
            </div>

            <div className="code-footer">
              <span>
                <span className="status-dot" />
                Always learning & building
              </span>
              <span>Developer</span>
            </div>
          </div>

          <div className="floating-tag tag-top">
            <span>☕</span> Java Developer
          </div>

          <div className="floating-tag tag-bottom">
            <span>✦</span> Always Building
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </section>

      {/* ABOUT */}
      <section className="about section-container" id="about">
        <div className="section-label">
          <span>01</span> ABOUT ME
        </div>

        <div className="about-grid">
          <h2>
            Turning ideas into
            <br />
            <span className="gradient-text">
              working solutions.
            </span>
          </h2>

          <div className="about-text">
            <p>
              I'm Atharva Rajendra Morajkar, a Computer
              Engineering graduate with internship experience
              in software development and web application development.
            </p>

            <p>
              During my internship at HashedBit Innovations,
              I worked with React.js, Node.js and Express.js,
              contributing to web application features,
              API integration, user management and form validation.
            </p>

            <p>
              I am familiar with Java, SQL, Spring Boot
              and relational databases. I enjoy learning
              new technologies, improving my development skills
              and building practical software applications.
            </p>

            <div className="about-stats">
              <div>
                <strong>8.6</strong>
                <span>Graduation CGPA</span>
              </div>
              <div>
                <strong>2026</strong>
                <span>Graduation Year</span>
              </div>
              <div>
                <strong>2</strong>
                <span>Featured Projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills section-container" id="skills">
        <div className="section-label">
          <span>02</span> TECHNICAL SKILLS
        </div>

        <div className="section-heading">
          <h2>
            My technical{" "}
            <span className="gradient-text">toolkit.</span>
          </h2>
          <p>
            Technologies, frameworks and development concepts
            included in my technical background.
          </p>
        </div>

        <div className="resume-skills-grid">
          {skills.map((group) => (
            <div className="resume-skill-card" key={group.category}>
              <h3>{group.category}</h3>
              <div className="project-tech">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        className="experience section-container"
        id="experience"
      >
        <div className="section-label">
          <span>03</span> WORK EXPERIENCE
        </div>

        <div className="career-card">
          <div className="career-icon">01</div>

          <div>
            <p className="project-type">
              SOFTWARE DEVELOPMENT INTERNSHIP
            </p>

            <h3>Software Developer Intern</h3>

            <p className="career-company">
              HashedBit Innovations
            </p>

            <p className="career-period">
              December 2025 – April 2026
            </p>

            <ul className="experience-list">
              <li>
                Worked on web application features using
                React.js, Node.js and Express.js.
              </li>
              <li>
                Developed and integrated API functionality
                for managing application data.
              </li>
              <li>
                Worked on user management and form
                validation features.
              </li>
              <li>
                Assisted with frontend and backend integration
                and database-related tasks.
              </li>
            </ul>

            <div className="project-tech">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>API Integration</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section-container" id="projects">
        <div className="section-label">
          <span>04</span> FEATURED PROJECTS
        </div>

        <div className="section-heading">
          <h2>
            Things I've{" "}
            <span className="gradient-text">worked on.</span>
          </h2>
          <p>
            Projects showcasing my interest in backend development,
            application development and text classification.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <span>↗</span>
              </div>

              <div className="project-symbol">&lt;/&gt;</div>

              <p className="project-type">{project.category}</p>

              <h3>{project.title}</h3>

              <span className="project-status">
                {project.status}
              </span>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github"
              >
                View GitHub Profile <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section
        className="education section-container"
        id="education"
      >
        <div className="section-label">
          <span>05</span> EDUCATION
        </div>

        <div className="section-heading">
          <h2>
            My academic{" "}
            <span className="gradient-text">background.</span>
          </h2>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <article className="education-card" key={item.degree}>
              <div className="education-number">
                0{index + 1}
              </div>

              <div className="education-details">
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <span>{item.period}</span>
              </div>

              <strong className="education-result">
                {item.result}
              </strong>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section
        className="certifications section-container"
        id="certifications"
      >
        <div className="section-label">
          <span>06</span> CERTIFICATIONS
        </div>

        <div className="certification-grid">
          {certifications.map((certification) => (
            <div className="certification-card" key={certification}>
              <span className="certification-icon">✦</span>
              <p>{certification}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section-container" id="contact">
        <div className="section-label">
          <span>07</span> GET IN TOUCH
        </div>

        <div className="contact-card">
          <p className="eyebrow">
            LET'S CONNECT AND GROW TOGETHER
          </p>

          <h2>
            Let's build something
            <br />
            <span className="gradient-text">
              great together.
            </span>
          </h2>

          <p className="contact-description">
            Interested in connecting, discussing technology
            or exploring a software development opportunity?
            Feel free to reach out.
          </p>

          <a
            href={`mailto:${email}`}
            className="primary-btn"
          >
            Send Me an Email <span>↗</span>
          </a>

          <div className="contact-socials">
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>

            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>

          <p className="contact-email">{email}</p>
          <p className="contact-location">
            Sanpada, Navi Mumbai, Maharashtra
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer section-container">
        <a href="#home" className="logo">
          atharva<span>.dev</span>
        </a>

        <p>Designed & built by Atharva Morajkar.</p>

        <a href="#home">Back to top ↑</a>

          <span className="copyright">
    © 2026 Atharva Rajendra Morajkar
  </span>
      </footer>
    </main>
  );
}
