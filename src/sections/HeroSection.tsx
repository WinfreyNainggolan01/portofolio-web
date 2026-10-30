import React from 'react';
import './HeroSection.css';
import type { ProfileData } from '../types/portfolio';
import avatarImage from '../assets/avatar-web.png';
import {
  ExternalLinkIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PinIcon,
} from '../components/Icons';

interface HeroSectionProps {
  profile: ProfileData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  return (
    <section id="home" className="section-wrapper hero-section">
      {/* Background ambient lighting */}
      <div className="ambient-glow-cobalt hero-glow-left" />
      <div className="ambient-glow-lime hero-glow-right" />

      <div className="container">
        {/* Section Index Marker */}
        <div className="hero-index-badge hero-anim-item hero-stagger-1">
          <span className="section-idx-num">01</span>
          <span className="section-idx-name">HOME</span>
        </div>

        <div className="hero-grid">
          {/* Left Column: Text & CTAs */}
          <div className="hero-content-col">
            {/* 1. Role label */}
            <div className="role-pill-badge hero-anim-item hero-stagger-1">
              <span>{profile.role}</span>
            </div>

            {/* 2. Headline */}
            <h1 className="hero-main-heading hero-anim-item hero-stagger-2">
              <span className="heading-line">{profile.headline.line1}</span>
              <span className="heading-highlight">{profile.headline.highlight}</span>
              <span className="heading-line">{profile.headline.line2}</span>
            </h1>

            {/* 3. Summary */}
            <p className="hero-summary-text hero-anim-item hero-stagger-3">
              {profile.summary}
            </p>

            {/* 4. CTAs */}
            <div className="hero-actions-group hero-anim-item hero-stagger-4">
              <a href="#projects" className="btn btn-lime">
                <span>View My Projects</span>
                <ExternalLinkIcon size={16} />
              </a>

              <a
                href={profile.cvUrl}
                download="Winfrey_Nainggolan_CV.pdf"
                className="btn btn-outline"
                aria-label="Download CV"
              >
                <DownloadIcon size={16} />
                <span>Download CV</span>
              </a>
            </div>

            {/* 5. Social Links */}
            <div className="hero-socials-row hero-anim-item hero-stagger-5">
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${profile.socialLinks.email}`}
                className="btn-icon"
                aria-label="Send Email"
              >
                <MailIcon size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: 6. Visual Composition with Real Avatar Cutout */}
          <div className="hero-visual-col hero-anim-item hero-stagger-6">
            <div className="hero-visual-stage">
              {/* Turn Ideas into Reality Doodle */}
              <div className="turn-ideas-badge">
                <span className="doodle-text">TURN IDEAS INTO REALITY</span>
                <svg className="doodle-arrow" width="34" height="26" viewBox="0 0 34 26" fill="none">
                  <path d="M2 14 C12 6, 20 8, 28 22 M28 22 L20 18 M28 22 L26 13" stroke="#D4FF24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Character Photo Avatar Artwork */}
              <div className="portrait-artwork-wrapper">
                {/* Backlight Ambient Glow */}
                <div className="portrait-backdrop-aura" />

                {/* Cyberpunk & Neon Decorative Doodles */}
                <div className="portrait-neon-doodles">
                  <svg className="neon-doodle-svg" viewBox="0 0 320 380" fill="none">
                    <path d="M30 100 Q 60 40, 140 50 T 280 70" stroke="#D4FF24" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.85" />
                    <path d="M270 130 L 300 150 L 300 220" stroke="#2E75F0" strokeWidth="2.5" opacity="0.85" />
                    <path d="M25 240 C 5 270, 20 310, 45 320" stroke="#D4FF24" strokeWidth="3" strokeLinecap="round" />
                    <path d="M270 250 C 300 270, 290 310, 260 330" stroke="#2E75F0" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>

                {/* User Transparent Avatar Cutout */}
                <div className="portrait-img-container">
                  <img
                    src={avatarImage}
                    alt={profile.name}
                    className="portrait-photo"
                    loading="eager"
                  />
                </div>

                {/* Location Badge */}
                <div className="location-badge-card">
                  <div className="location-icon-wrapper">
                    <PinIcon size={14} className="location-pin" />
                  </div>
                  <span className="location-text">{profile.location}</span>
                </div>
              </div>

              {/* Floating Code Snippet Card */}
              <div className="code-snippet-card">
                <div className="code-snippet-header">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                  <span className="code-file-label">developer.ts</span>
                </div>
                <div className="code-snippet-body">
                  <div className="code-line">
                    <span className="tok-keyword">const</span>{' '}
                    <span className="tok-var">developer</span> = &#123;
                  </div>
                  <div className="code-line indent">
                    <span className="tok-prop">name</span>:{' '}
                    <span className="tok-str">"{profile.codeSnippet.developerName}"</span>,
                  </div>
                  <div className="code-line indent">
                    <span className="tok-prop">role</span>:{' '}
                    <span className="tok-str">"{profile.codeSnippet.role}"</span>,
                  </div>
                  <div className="code-line indent">
                    <span className="tok-prop">focus</span>: [
                    {profile.codeSnippet.focus.map((f, i) => (
                      <React.Fragment key={f}>
                        <span className="tok-str">"{f}"</span>
                        {i < profile.codeSnippet.focus.length - 1 ? ', ' : ''}
                      </React.Fragment>
                    ))}
                    ],
                  </div>
                  <div className="code-line indent">
                    <span className="tok-prop">goal</span>:{' '}
                    <span className="tok-str">"{profile.codeSnippet.goal}"</span>,
                  </div>
                  <div className="code-line">&#125;;</div>
                  <div className="code-comment-block">
                    {profile.codeSnippet.statusNote.map((note, idx) => (
                      <div key={idx} className="code-comment">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
