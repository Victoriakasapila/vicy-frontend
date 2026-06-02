import ProjectCard from "../components/ProjectCard";

function Projects({ projects }) {
  return (
    <section className="page-section" id="projects">
      <h2>Projects</h2>
      <div className="projects-container">
        {(projects || []).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
