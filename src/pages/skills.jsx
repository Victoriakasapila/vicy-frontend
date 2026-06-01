import "./App.css";
import { Link } from "react-router-dom";

function Skills() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-text">

          <h1>
            Data Science <span>Student</span>
            <br />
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

      {/* SKILLS SECTION */}
      <section id="skills">

        <h2>My Skills</h2>

        <div className="skills-container">

          <div className="card">
            <h3>Data Science</h3>
            <p>
              Data Cleaning, EDA, Machine Learning, Data Visualization,
              Pandas, NumPy and Statistical Analysis.
            </p>
          </div>

          <div className="card">
            <h3>Frontend Development</h3>
            <p>
              HTML, CSS, JavaScript, React and modern UI design principles.
            </p>
          </div>

          <div className="card">
            <h3>Backend Development</h3>
            <p>
              Node.js, Express.js, MongoDB and API development.
            </p>
          </div>

          <div className="card">
            <h3>Tools</h3>
            <p>
              GitHub, VS Code, Vercel, Render, Python and data tools.
            </p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Skills;