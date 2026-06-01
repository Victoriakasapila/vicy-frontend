import "./Projects.css";
import { Link } from "react-router-dom";

function Projects() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-text">

          <h1>
            Data Science <span>Student</span><br />
            & Creative Developer
          </h1>

          <p>
            Hello, I’m Victoria Kasapila — a passionate Data Science student
            focused on intelligent systems, data analytics, machine learning,
            backend development and modern web technologies.
          </p>

          <div className="buttons">

            <a href="/cv.pdf" download className="btn">
              Download CV
            </a>

            <Link to="/projects" className="btn">
              View Projects
            </Link>

            <Link to="/contact" className="btn">
              Contact Me
            </Link>

          </div>

        </div>

        <div className="hero-image">
          <div className="image-box">
            <img src="/your-picture.jpg" alt="Victoria" />
          </div>
        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section id="projects">

        <h2>Projects</h2>

        <div className="projects-container">

          <div className="card">
            <h3>Automated Data Cleaner & EDA System</h3>
            <p>
              A smart web application that automatically cleans datasets,
              removes duplicates, handles missing values and performs
              exploratory data analysis.
            </p>

            <div className="project-buttons">
              <a
                href="https://yourprojectlink.com"
                className="small-btn"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>

              <a href="#" className="small-btn">GitHub</a>
            </div>
          </div>

          <div className="card">
            <h3>Dynamic Portfolio & Analytics System</h3>
            <p>
              A full-stack portfolio system with frontend, backend APIs,
              analytics tracking and downloadable portfolio integration.
            </p>

            <div className="project-buttons">
              <a href="#" className="small-btn">Live Demo</a>
              <a href="#" className="small-btn">GitHub</a>
            </div>
          </div>

          <div className="card">
            <h3>Student Data Dashboard</h3>
            <p>
              Interactive dashboard for student data visualization,
              filtering, analytics and reporting using modern charts.
            </p>

            <div className="project-buttons">
              <a href="#" className="small-btn">Live Demo</a>
              <a href="#" className="small-btn">GitHub</a>
            </div>
          </div>

          <div className="card">
            <h3>Machine Learning Prediction System</h3>
            <p>
              Predictive system using machine learning algorithms to analyze
              datasets and generate intelligent predictions.
            </p>

            <div className="project-buttons">
              <a href="#" className="small-btn">Live Demo</a>
              <a href="#" className="small-btn">GitHub</a>
            </div>
          </div>

        </div>

      </section>
    </>
  );
}

export default Projects;