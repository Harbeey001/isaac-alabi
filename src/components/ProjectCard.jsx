
export default function ProjectCard({ project, index, onOpen }) {
  const large = index % 3 === 0;

  return (
    <article
      className={`project-card ${large ? 'project-card--large' : ''}`}
    >
      <button
        type="button"
        className="project-image"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} project`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="eager"
          decoding="async"
        />

        <span className="project-open">
          View case study <span>↗</span>
        </span>
      </button>

      <div className="project-meta">
        <div>
          <span className="project-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3>{project.title}</h3>
        </div>

        <div className="project-details">
          <span>{project.category}</span>
          <span>{project.location}</span>
          <span>{project.year}</span>
        </div>
      </div> 
    </article>
  );
}
