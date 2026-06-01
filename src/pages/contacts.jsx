import "./Contact.css";
import { Link } from "react-router-dom";

function Contact() {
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

      {/* CONTACT SECTION */}
      <section id="contact">

        <h2>Contact Me</h2>

        <div className="contact-container">

          <div className="card contact-item">
            <h3>Email</h3>
            <a href="mailto:victoria@email.com">
              victoria@email.com
            </a>
          </div>

          <div className="card contact-item">
            <h3>Phone</h3>
            <a href="tel:+255700000000">
              +255 700 000 000
            </a>
          </div>

          <div className="card contact-item">
            <h3>GitHub</h3>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              Visit GitHub
            </a>
          </div>

          <div className="card contact-item">
            <h3>LinkedIn</h3>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              Visit LinkedIn
            </a>
          </div>

        </div>

      </section>

      <footer>
        © 2026 Victoria Kasapila Portfolio | Designed with Creativity ✨
      </footer>
    </>
  );
}

export default Contact;