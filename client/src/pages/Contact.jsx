import { personalInfo } from '../data/portfolio';
import './Contact.css';

export default function Contact() {
  return (
    <div className="page contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact</h1>
          <p>Let's connect — I'm open to new opportunities and collaborations.</p>
        </div>
      </div>

      <div className="contact-body container">
        <div className="contact-info-wrap">
          <h2>Contact Info</h2>
          <div className="contact-info-list">
            <div className="ci-item">
              <div className="ci-icon-wrap">✉️</div>
              <div>
                <div className="ci-label">Email</div>
                <a href={`mailto:${personalInfo.email}`} className="ci-value ci-link">
                  {personalInfo.email}
                </a>
              </div>
            </div>
            <div className="ci-item">
              <div className="ci-icon-wrap">📞</div>
              <div>
                <div className="ci-label">Phone</div>
                <a href={`tel:${personalInfo.phone}`} className="ci-value ci-link">
                  {personalInfo.phone}
                </a>
              </div>
            </div>
            <div className="ci-item">
              <div className="ci-icon-wrap">📍</div>
              <div>
                <div className="ci-label">Location</div>
                <span className="ci-value">{personalInfo.location}</span>
              </div>
            </div>
            <div className="ci-item">
              <div className="ci-icon-wrap">💼</div>
              <div>
                <div className="ci-label">LinkedIn</div>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ci-value ci-link"
                >
                  View Profile →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
