import React, { useState } from 'react';
import './ContactSection.css';
import type { ContactData } from '../types/portfolio';
import {
  WhatsappIcon,
  MailIcon,
  LinkedinIcon,
  GithubIcon,
  ExternalLinkIcon,
} from '../components/Icons';

interface ContactSectionProps {
  contact: ContactData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contact }) => {
  const [copied, setCopied] = useState(false);

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
    contact.emailSubject || 'Opportunity Inquiry'
  )}&body=${encodeURIComponent(contact.emailBody || '')}`;

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-wrapper contact-section">
      <div className="container">
        {/* Section Header with reveal */}
        <div className="section-header-row reveal-block" data-reveal="true">
          <div className="section-number-col">
            <span className="section-number">07</span>
            <span className="section-label">CONTACT</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-title">
              LET'S CONNECT
            </h2>
            <p className="section-subtitle">{contact.description}</p>
          </div>
        </div>

        {/* Contact Actions Box with reveal */}
        <div className="contact-actions-card card-surface reveal-block stagger-2" data-reveal="true">
          <div className="contact-buttons-group">
            {/* Primary: WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lime contact-primary-btn"
            >
              <WhatsappIcon size={20} />
              <span>Chat on WhatsApp</span>
              <ExternalLinkIcon size={16} />
            </a>

            {/* Secondary: Email */}
            <a href={mailtoUrl} className="btn btn-outline contact-secondary-btn">
              <MailIcon size={18} />
              <span>Send Email</span>
              <ExternalLinkIcon size={16} />
            </a>

            {/* Social Links */}
            <div className="contact-social-pills">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-box-btn linkedin-box"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-box-btn github-box"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick Copy Email Fallback */}
          <div className="email-copy-bar">
            <span className="email-label">Direct email:</span>
            <code className="email-address">{contact.email}</code>
            <button
              type="button"
              className="copy-email-btn"
              onClick={copyEmailToClipboard}
              aria-label="Copy email address"
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
