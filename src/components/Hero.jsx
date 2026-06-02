import { Link } from "react-router-dom";

function Hero({ profile, compact = false }) {
  const displayName = profile?.name || "Victoria Kasapila";
  const heroClass = compact ? "hero hero--compact" : "hero";

  return (
    <section className={heroClass}>
      <div className="hero-text">
        <h1>
          Data Science <span>Student</span>
          <br />
          & Creative Developer
        </h1>
        <p>{profile?.bio || profile?.tagline || "Data Science student portfolio"}</p>
        <div className="buttons">
          <a href={profile?.cvUrl || "/CV.pdf"} download className="btn">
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
          <img
            src={profile?.photoUrl || "/victoria.jpg"}
            alt={displayName}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "data:image/svg+xml," +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect fill="#1d3557" width="100%" height="100%"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#c77dff" font-family="sans-serif" font-size="28">VK</text></svg>'
                );
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
