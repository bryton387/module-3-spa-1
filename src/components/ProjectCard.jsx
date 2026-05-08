import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      {project.image && (
        <img src={project.image} alt={`${project.title} image`} className="project-image" />
      )}
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
