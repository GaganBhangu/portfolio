import { projects } from '../data/portfolio';
import './Projects.css';

export default function Projects() {
  return (
    <div className="page projects-page">
      <div className="page-header">
        <div className="container">
          <h1>Projects</h1>
          <p>Freelance and personal projects built end-to-end.</p>
        </div>
      </div>

      <div className="projects-body container">
        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={i} className="project-card">
              <div className="project-card-top">
                <div>
                  <h2 className="project-title">{project.name}</h2>
                  <span className="project-type">{project.type}</span>
                </div>
                <div className="project-stack">
                  {project.stack.map(tech => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
              <ul className="project-card-points">
                {project.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
