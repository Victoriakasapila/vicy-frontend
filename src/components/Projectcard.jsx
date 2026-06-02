function ProjectCard({ project }) {
  const { title, description, tags = [], demoUrl, githubUrl } = project;

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      {tags.length > 0 && (
        <div className="tag-list">
          {tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="project-buttons">
        {demoUrl && (
          <a
            href={demoUrl}
            className="small-btn"
            target={demoUrl.startsWith("http") ? "_blank" : undefined}
            rel={demoUrl.startsWith("http") ? "noreferrer" : undefined}
          >
            Live Demo
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            className="small-btn"
            target={githubUrl.startsWith("http") ? "_blank" : undefined}
            rel={githubUrl.startsWith("http") ? "noreferrer" : undefined}
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
