const ProjectCard = ({ project, onRemoveProject }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${project.title}"?`)) {
      onRemoveProject(project.id);
    }
  };

  const projectInitials = project.title
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="project-card">
      {project.image && (
        <img src={project.image} alt={`${project.title} image`} className="project-image" />
      )}
      {!project.image && <div className="project-badge">{projectInitials}</div>}
      <div className="project-content">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <button onClick={handleDelete} className="delete-btn">
          Remove
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
