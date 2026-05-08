import ProjectCard from './ProjectCard';

const ProjectList = ({ projects, onRemoveProject }) => {
  return (
    <div className="project-list">
      {projects.length === 0 ? (
        <div className="no-projects">
          <h3>No projects matched your filters.</h3>
          <p>Try a different search, switch categories, or add a new project above.</p>
        </div>
      ) : (
        <>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onRemoveProject={onRemoveProject}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default ProjectList;
