import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* HERO ONLY */}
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
            <img src="/victoria.jpg" alt="Victoria" />
          </div>

        </div>

      </section>

      {/* FOOTER optional */}
      <footer>
        © 2026 Victoria Kasapila Portfolio | Designed with Creativity ✨
      </footer>
    </>
  );
}

export default Home;