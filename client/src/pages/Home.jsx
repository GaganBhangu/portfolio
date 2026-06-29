import { Link } from 'react-router-dom';
import { personalInfo, stats, domainExpertise } from '../data/portfolio';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Open to Opportunities</div>
            <h1>{personalInfo.name}</h1>
            <h2>{personalInfo.title}</h2>
            <p className="hero-tagline">{personalInfo.tagline}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">View Projects</Link>
              <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map(({ value, label }) => (
              <div key={label} className="stat-card">
                <span className="stat-value">{value}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="domains-section">
        <div className="container">
          <p className="domains-label">Domain Expertise</p>
          <div className="domains-grid">
            {domainExpertise.map(({ domain, items }) => (
              <div key={domain} className="domain-card">
                <h3 className="domain-title">{domain}</h3>
                <ul className="domain-items">
                  {items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Let's build something great together.</h2>
            <p>I'm available for freelance projects, full-time roles, and consulting engagements.</p>
            <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
