import React, { useState, useRef, useEffect, useCallback } from 'react';
import './OrganizationsSection.css';
import type { OrganizationItem } from '../types/portfolio';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface OrganizationsSectionProps {
  organizations: OrganizationItem[];
}

export const OrganizationsSection: React.FC<OrganizationsSectionProps> = ({ organizations }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activePageIndex, setActivePageIndex] = useState(0);

  // Each page shows 2 cards on desktop
  const totalPages = Math.ceil(organizations.length / 2);

  const updateScrollButtons = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      // Determine active page
      if (clientWidth > 0) {
        const page = Math.round(scrollLeft / clientWidth);
        setActivePageIndex(Math.min(Math.max(0, page), totalPages - 1));
      }
    }
  }, [totalPages]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    updateScrollButtons();
    const t1 = setTimeout(updateScrollButtons, 60);
    const t2 = setTimeout(updateScrollButtons, 300);

    container.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      container.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scrollByDirection = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const firstCard = container.querySelector('.org-card') as HTMLElement | null;
    // Scroll by width of visible view or 2 cards
    const step = firstCard ? (firstCard.offsetWidth + 24) * 2 : container.clientWidth;
    container.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const scrollToPage = (pageIndex: number) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollAmount = pageIndex * container.clientWidth;
    container.scrollTo({
      left: scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="organization" className="section-wrapper organizations-section">
      <div className="container">
        {/* Section Header with reveal */}
        <div className="section-header-row reveal-block" data-reveal="true">
          <div className="section-number-col">
            <span className="section-number">04</span>
            <span className="section-label">ORGANIZATIONS</span>
          </div>
          <div className="section-title-col">
            <div className="org-header-flex">
              <div>
                <h2 className="section-title">
                  CAMPUS ACTIVITIES
                </h2>
                <p className="section-subtitle">
                  Dokumentasi dan rekam jejak kepemimpinan mahasiswa, kepanitiaan pemilu, riset data science, serta software engineering di Institut Teknologi Del.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Card Per Page Carousel Wrapper */}
        <div className="org-carousel-wrapper reveal-block stagger-1" data-reveal="true">
          {/* Left Arrow Button */}
          <button
            type="button"
            className={`org-arrow-btn arrow-prev ${!canScrollLeft ? 'is-disabled' : ''}`}
            onClick={() => scrollByDirection('left')}
            disabled={!canScrollLeft}
            aria-label="Organisasi sebelumnya"
            title="Organisasi sebelumnya"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Carousel Track: Exactly 2 cards per view */}
          <div ref={scrollContainerRef} className="org-carousel-track">
            {organizations.map((org) => (
              <article key={org.id} className="org-card card-surface">
                {/* Direct Photo Thumbnail Header */}
                <div className="org-thumbnail-wrap">
                  <img
                    src={org.coverImage}
                    alt={org.name}
                    className="org-thumbnail-img"
                    loading="lazy"
                  />
                  <div className="org-thumbnail-gradient" />

                  {/* Badges on Thumbnail */}
                  <div className="org-thumb-type-badge">
                    <span>{org.type}</span>
                  </div>
                  <div className="org-thumb-abbr-badge">
                    <span>{org.abbreviation}</span>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="org-card-body">
                  <div className="org-meta-row">
                    <span className="org-period-text">
                      <Calendar size={13} className="meta-icon" />
                      {org.period}
                    </span>
                    {org.durationSummary && (
                      <span className="org-duration-tag">{org.durationSummary}</span>
                    )}
                  </div>

                  <h3 className="org-card-title">{org.name}</h3>

                  <div className="org-role-box">
                    <ShieldCheck size={15} className="role-icon" />
                    <span className="org-role-label">{org.role}</span>
                  </div>

                  <p className="org-card-description">{org.description}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            className={`org-arrow-btn arrow-next ${!canScrollRight ? 'is-disabled' : ''}`}
            onClick={() => scrollByDirection('right')}
            disabled={!canScrollRight}
            aria-label="Organisasi selanjutnya"
            title="Organisasi selanjutnya"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Carousel Pagination Dots */}
        {totalPages > 1 && (
          <div className="org-pagination-dots" role="tablist" aria-label="Halaman kegiatan organisasi">
            {Array.from({ length: totalPages }).map((_, pIdx) => {
              const isActive = pIdx === activePageIndex;
              return (
                <button
                  key={pIdx}
                  type="button"
                  className={`org-dot-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => scrollToPage(pIdx)}
                  aria-label={`Lihat halaman ${pIdx + 1}`}
                  role="tab"
                  aria-selected={isActive}
                >
                  <span className="dot-inner" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
