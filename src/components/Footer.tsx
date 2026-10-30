import React from 'react';
import './Footer.css';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

interface FooterProps {
  initials?: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export const Footer: React.FC<FooterProps> = ({
  initials = 'AK.',
  githubUrl,
  linkedinUrl,
  email,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="logo-letters">{initials.replace('.', '')}</span>
            <span className="logo-dot">.</span>
          </a>
          <p className="footer-tagline">
            Designing and scaling modern digital infrastructure and applications.
          </p>
        </div>

        <div className="footer-center">
          <span className="footer-copy">
            © {currentYear} {initials.replace('.', '')}. Built with React & TypeScript.
          </span>
        </div>

        <div className="footer-socials">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${email}`}
            className="footer-social-link"
            aria-label="Email"
          >
            <MailIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
