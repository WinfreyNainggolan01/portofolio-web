import React from 'react';
import './ExperienceSection.css';
import type { ExperienceItem } from '../types/portfolio';
import {
  BuildingIcon,
  UniversityIcon,
  UsersIcon,
  BriefcaseIcon,
} from '../components/Icons';

interface ExperienceSectionProps {
  experienceList: ExperienceItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experienceList }) => {
  const renderCategoryIcon = (iconType: ExperienceItem['categoryIcon']) => {
    switch (iconType) {
      case 'building':
        return <BuildingIcon size={24} />;
      case 'university':
        return <UniversityIcon size={24} />;
      case 'users':
        return <UsersIcon size={24} />;
      case 'briefcase':
      default:
        return <BriefcaseIcon size={24} />;
    }
  };

  return (
    <section id="experience" className="section-wrapper experience-section">
      <div className="container">
        {/* Section Header with reveal */}
        <div className="section-header-row reveal-block" data-reveal="true">
          <div className="section-number-col">
            <span className="section-number">02</span>
            <span className="section-label">EXPERIENCE</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-title">
              MY JOURNEY
            </h2>
            <p className="section-subtitle">
              A timeline of my professional, academic, and organizational experience.
            </p>
          </div>
        </div>

        {/* Central Alternating Timeline */}
        <div className="alternating-timeline">
          {/* Central Vertical Line (Reveals from top to bottom scaleY) */}
          <div className="timeline-spine-line" data-reveal="true" />

          <div className="timeline-rows-container">
            {experienceList.map((item, index) => {
              const isRight = index % 2 === 0;
              const isLimeNode = index === 0 || index === experienceList.length - 1;

              return (
                <div
                  key={item.id}
                  className={`timeline-row ${isRight ? 'row-right' : 'row-left'}`}
                  data-reveal="true"
                  data-side={isRight ? 'right' : 'left'}
                >
                  {/* Left Side Container */}
                  <div className="timeline-col col-left">
                    {!isRight && (
                      <div className="timeline-content-wrapper align-right">
                        <div className="timeline-icon-box" title={item.organization}>
                          {renderCategoryIcon(item.categoryIcon)}
                        </div>
                        <div className="timeline-text-block">
                          <div className="timeline-date-group align-right">
                            <div className="timeline-date-label">
                              {item.startDate} {item.endDate ? `– ${item.endDate}` : (item.current ? '– Present' : '')}
                            </div>
                            {item.duration && (
                              <span className="timeline-duration-badge">
                                {item.duration}
                              </span>
                            )}
                          </div>
                          <h3 className="timeline-role-heading">{item.role}</h3>
                          <div className="timeline-org-sub">{item.organization}</div>
                          {item.highlights && item.highlights.length > 0 && (
                            <ul className="timeline-points-list">
                              {item.highlights.map((pt, pIdx) => (
                                <li key={pIdx}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Center Node on the spine */}
                  <div className="timeline-node-anchor">
                    <div className={`timeline-donut-node ${isLimeNode ? 'donut-lime' : 'donut-silver'}`} />
                  </div>

                  {/* Right Side Container */}
                  <div className="timeline-col col-right">
                    {isRight && (
                      <div className="timeline-content-wrapper align-left">
                        <div className="timeline-text-block">
                          <div className="timeline-date-group align-left">
                            <div className="timeline-date-label">
                              {item.startDate} {item.endDate ? `– ${item.endDate}` : (item.current ? '– Present' : '')}
                            </div>
                            {item.duration && (
                              <span className="timeline-duration-badge">
                                {item.duration}
                              </span>
                            )}
                          </div>
                          <h3 className="timeline-role-heading">{item.role}</h3>
                          <div className="timeline-org-sub">{item.organization}</div>
                          {item.highlights && item.highlights.length > 0 && (
                            <ul className="timeline-points-list">
                              {item.highlights.map((pt, pIdx) => (
                                <li key={pIdx}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="timeline-icon-box" title={item.organization}>
                          {renderCategoryIcon(item.categoryIcon)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
