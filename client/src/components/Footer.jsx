import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-name">{personalInfo.name}</span>
        <span className="footer-sep">·</span>
        <span className="footer-copy">© {new Date().getFullYear()} All rights reserved</span>
        <span className="footer-sep">·</span>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">
          LinkedIn
        </a>
        <span className="footer-sep">·</span>
        <Link to="/contact" className="footer-link">Contact</Link>
      </div>
    </footer>
  );
}
