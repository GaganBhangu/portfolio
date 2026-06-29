import { experience } from '../data/portfolio';
import './Experience.css';

export default function Experience() {
  return (
    <div className="page exp-page">
      <div className="page-header">
        <div className="container">
          <h1>Experience</h1>
          <p>My professional journey and the projects I've delivered.</p>
        </div>
      </div>

      <div className="exp-body container">
        <div className="timeline">
          {experience.map((job, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="job-header">
                  <div className="job-title-wrap">
                    <h2 className="job-role">{job.role}</h2>
                    <div className="job-company">{job.company}</div>
                  </div>
                  <div className="job-meta">
                    <span className="job-period">{job.period}</span>
                    <span className="job-location">📍 {job.location}</span>
                  </div>
                </div>

                <div className="projects-list">
                  {job.projects.map((project, j) => (
                    <div key={j} className="project-block">
                      <h3 className="project-block-name">{project.name}</h3>
                      <ul className="project-points">
                        {project.points.map((point, k) => (
                          <li key={k}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
