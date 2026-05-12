import React from "react";
import { Link } from "react-router-dom";

function Projects() {
  const projects = [
    { id: 1, name: "Portfolio Website" },
    { id: 2, name: "E-Commerce App" },
    { id: 3, name: "Chat Application" },
  ];

  return (
    <div>
      <h1>Projects Page</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <Link to={`/projects/${project.id}`}>
            {project.name}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Projects;