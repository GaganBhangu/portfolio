import { skills } from '../data/portfolio';
import './Skills.css';

export default function Skills() {
  return (
    <div className="page skills-page">
      <div className="page-header">
        <div className="container">
          <h1>Skills</h1>
          <p>Technologies and methodologies I work with every day.</p>
        </div>
      </div>

      <div className="skills-body container">
        <div className="skills-grid">
          {skills.map(({ category, icon, items }) => (
            <div key={category} className="skill-card">
              <div className="skill-card-header">
                <span className="skill-icon">{icon}</span>
                <h3>{category}</h3>
              </div>
              <div className="skill-tags">
                {items.map(item => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
