import React from 'react';
import './TechStackSection.css';
import type { TechnologyItem } from '../types/portfolio';
import { TechIcon } from '../components/TechIcon';

interface TechStackSectionProps {
  technologies: TechnologyItem[];
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({ technologies }) => {
  return (
    <section id="tech-stack" className="section-wrapper tech-stack-section">
      <div className="container">
        {/* Section Header with reveal */}
        <div className="section-header-row reveal-block" data-reveal="true">
          <div className="section-number-col">
            <span className="section-number">05</span>
            <span className="section-label">TECH STACK</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-title">
              TECHNOLOGIES I USE
            </h2>
            <p className="section-subtitle">
              Tools and technologies that I use to build, deploy, and maintain digital products.
            </p>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="technologies-grid reveal-block" data-reveal="true">
          {technologies.map((tech) => (
            <div key={tech.id} className="tech-tile-card card-surface">
              <div className="tech-tile-icon-box">
                <TechIcon id={tech.id} name={tech.name} size={32} />
              </div>
              <span className="tech-tile-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

