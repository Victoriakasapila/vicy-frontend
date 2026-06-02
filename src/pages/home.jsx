import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";

function Home({ profile, projects }) {
  const featured = (projects || [])
    .filter((p) => p.featured)
    .slice(0, 2);

  return (
    <>
      <Hero profile={profile} />
      {featured.length > 0 && (
        <section className="page-section" id="featured-projects">
          <h2>Featured Projects</h2>
          <div className="projects-container">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/projects" className="btn">
              View All Projects
            </Link>
          </p>
        </section>
      )}
    </>
  );
}

export default Home;
