import { personalInfo, education, languages, softSkills } from '../data/portfolio';
import './About.css';

export default function About() {
  return (
    <div className="page about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Me</h1>
          <p>Background, education, and what drives me.</p>
        </div>
      </div>

      <div className="about-body container">
        <section className="about-section">
          <h2 className="section-heading">Professional Summary</h2>
          <p className="summary-text">{personalInfo.summary}</p>
        </section>

        <section className="about-section">
          <h2 className="section-heading">Education</h2>
          <div className="edu-list">
            {education.map((edu) => (
              <div key={edu.degree} className="edu-card">
                <div className="edu-year">{edu.year}</div>
                <div className="edu-info">
                  <h3>{edu.degree}</h3>
                  <div className="edu-field">{edu.field}</div>
                  <div className="edu-institution">{edu.institution}</div>
                  <span className="edu-grade">{edu.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="about-two-col">
          <section className="about-section">
            <h2 className="section-heading">Languages</h2>
            <div className="lang-list">
              {languages.map(({ lang, level }) => (
                <div key={lang} className="lang-item">
                  <span className="lang-name">{lang}</span>
                  <span className="lang-level">{level}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="about-section">
            <h2 className="section-heading">Soft Skills</h2>
            <div className="soft-skills-list">
              {softSkills.map(skill => (
                <span key={skill} className="soft-skill-tag">{skill}</span>
              ))}
            </div>
          </section>
        </div>

        <section className="about-section contact-strip">
          <h2 className="section-heading">Get in Touch</h2>
          <div className="contact-quick">
            <a href={`mailto:${personalInfo.email}`} className="cq-item">
              <span className="cq-icon">✉️</span>
              <span>{personalInfo.email}</span>
            </a>
            <a href={`tel:${personalInfo.phone}`} className="cq-item">
              <span className="cq-icon">📞</span>
              <span>{personalInfo.phone}</span>
            </a>
            <div className="cq-item">
              <span className="cq-icon">📍</span>
              <span>{personalInfo.location}</span>
            </div>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="cq-item">
              <span className="cq-icon">💼</span>
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
