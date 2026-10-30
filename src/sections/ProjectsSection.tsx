import React, { useState, useRef, useEffect, useCallback } from 'react';
import './ProjectsSection.css';
import type { ProjectItem } from '../types/portfolio';
import { ExternalLinkIcon, PlayIcon, GithubIcon } from '../components/Icons';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Dynamically load all project thumbnails from src/assets/project-thumbnail
const thumbnailModules = import.meta.glob<string>(
  '../assets/project-thumbnail/*.{png,jpg,jpeg,webp,svg,PNG,JPG,JPEG,WEBP,SVG}',
  { eager: true, import: 'default' }
);

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [playingProjectId, setPlayingProjectId] = useState<string | null>(null);
  const isCarousel = projects.length > 3;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollButtons = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 8);

      const hasOverflow = scrollWidth > clientWidth;
      if (hasOverflow) {
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);
      } else {
        setCanScrollRight(projects.length > 3);
      }

      const firstCard = scrollContainerRef.current.querySelector('.project-card') as HTMLElement | null;
      if (firstCard) {
        const cardWidth = firstCard.offsetWidth + 24;
        const isAtEnd = scrollLeft >= scrollWidth - clientWidth - 16;
        if (isAtEnd) {
          setActiveIndex(projects.length - 1);
        } else {
          const idx = Math.min(
            Math.max(0, Math.round(scrollLeft / cardWidth)),
            projects.length - 1
          );
          setActiveIndex(idx);
        }
      }
    }
  }, [projects.length]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !isCarousel) return;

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
  }, [updateScrollButtons, isCarousel]);

  const scrollByDirection = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const firstCard = container.querySelector('.project-card') as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    container.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const firstCard = container.querySelector('.project-card') as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const targetLeft = index === projects.length - 1 ? maxScroll : Math.min(index * step, maxScroll);
    container.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  };

  const getYouTubeEmbedUrl = (url?: string): string | null => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    if (!videoId) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  };

  const getProjectThumbnail = (project: ProjectItem): string | null => {
    // 1. Explicit project.thumbnail (URL or filename)
    if (project.thumbnail) {
      if (
        project.thumbnail.startsWith('http') ||
        project.thumbnail.startsWith('data:') ||
        project.thumbnail.startsWith('/assets')
      ) {
        return project.thumbnail;
      }
      for (const [path, url] of Object.entries(thumbnailModules)) {
        if (
          path.endsWith(`/${project.thumbnail}`) ||
          path.toLowerCase().endsWith(`/${project.thumbnail.toLowerCase()}`)
        ) {
          return url;
        }
      }
    }

    // 2. Auto-match by project ID or slug in src/assets/project-thumbnail
    const cleanId = project.id.toLowerCase().replace(/^project-/, '');
    for (const [path, url] of Object.entries(thumbnailModules)) {
      const filename = path.split('/').pop()?.toLowerCase() || '';
      const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.')) || filename;
      if (
        nameWithoutExt === project.id.toLowerCase() ||
        nameWithoutExt === cleanId ||
        filename.includes(project.id.toLowerCase()) ||
        filename.includes(cleanId)
      ) {
        return url;
      }
    }

    // 3. Auto fallback to YouTube high-res thumbnail if available
    if (project.youtubeUrl) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
      const match = project.youtubeUrl.match(regExp);
      const videoId = match && match[2].length === 11 ? match[2] : null;
      if (videoId) {
        return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      }
    }

    return null;
  };

  const renderWebThumbnail = (projectId: string) => {
    switch (projectId) {
      case 'project-docker-monitoring':
        return (
          <div className="web-thumbnail-preview grafana-preview">
            <div className="preview-chrome">
              <div className="preview-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="preview-url-bar">grafana.monitoring.internal:3000</div>
              <span className="preview-live-tag docker-tag">GRAFANA</span>
            </div>

            <div className="grafana-ui-body">
              <div className="grafana-stats-row">
                <div className="grafana-stat-card">
                  <span className="stat-label">HTTP REQ/S</span>
                  <span className="stat-value green">2.4k</span>
                </div>
                <div className="grafana-stat-card">
                  <span className="stat-label">REDIS HIT</span>
                  <span className="stat-value cyan">94.8%</span>
                </div>
                <div className="grafana-stat-card">
                  <span className="stat-label">LATENCY</span>
                  <span className="stat-value lime">18ms</span>
                </div>
              </div>

              <div className="grafana-chart-mock">
                <svg viewBox="0 0 280 40" className="metric-svg" preserveAspectRatio="none">
                  <path d="M0,25 Q35,8 70,22 T140,15 T210,28 T280,10" fill="none" stroke="#22d3ee" strokeWidth="2" />
                  <path d="M0,32 Q40,18 80,30 T160,20 T240,32 T280,18" fill="none" stroke="#d4ff24" strokeWidth="1.5" strokeDasharray="3 2" />
                </svg>
              </div>

              <div className="docker-containers-row">
                <span className="container-pill"><span className="pulse-dot" /> nginx-proxy</span>
                <span className="container-pill"><span className="pulse-dot" /> prometheus</span>
                <span className="container-pill"><span className="pulse-dot" /> redis-cache</span>
              </div>
            </div>
          </div>
        );

      case 'project-tobainsight':
        return (
          <div className="web-thumbnail-preview toba-preview">
            {/* Browser top chrome */}
            <div className="preview-chrome">
              <div className="preview-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="preview-url-bar">tobainsight.tech</div>
              <span className="preview-live-tag">LIVE WEB</span>
            </div>

            {/* Chatbot Interface Graphics */}
            <div className="toba-ui-body">
              <div className="toba-bg-scenery">
                {/* Lake Toba Mountains Silhouette */}
                <svg viewBox="0 0 300 80" className="mountain-svg" preserveAspectRatio="none">
                  <path d="M0,60 Q50,20 100,50 T200,30 T300,55 L300,80 L0,80 Z" fill="#0d1b2a" />
                  <path d="M0,68 Q80,45 160,65 T300,60 L300,80 L0,80 Z" fill="#1b2a4a" />
                </svg>
              </div>

              <div className="toba-chat-container">
                <div className="chat-bubble user-bubble">
                  <span>Rekomendasi wisata Danau Toba terbaik?</span>
                </div>
                <div className="chat-bubble bot-bubble">
                  <span className="bot-avatar-tag">AI</span>
                  <span>Menampilkan 5 spot wisata unggulan via Neo4j Graph-RAG...</span>
                </div>
              </div>

              <div className="toba-tech-badge">
                <span className="glow-dot" />
                <span>Hybrid Graph-RAG • FastAPI + React</span>
              </div>
            </div>
          </div>
        );

      case 'project-pasarku':
        return (
          <div className="web-thumbnail-preview pasarku-preview">
            {/* Mobile App Frame Simulation */}
            <div className="preview-chrome">
              <div className="preview-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="preview-url-bar">pasarku-umkm.app</div>
              <span className="preview-live-tag flutter-tag">FLUTTER</span>
            </div>

            <div className="pasarku-ui-body">
              <div className="pasarku-header-bar">
                <div className="search-mockup">🔍 Cari produk UMKM lokal...</div>
              </div>

              <div className="pasarku-products-grid">
                <div className="product-card-mockup">
                  <div className="prod-img-placeholder prod-img-1" />
                  <div className="prod-info-mock">
                    <span className="prod-title">Kopi Lintong Arabika</span>
                    <span className="prod-price">Rp 65.000</span>
                  </div>
                </div>
                <div className="product-card-mockup">
                  <div className="prod-img-placeholder prod-img-2" />
                  <div className="prod-info-mock">
                    <span className="prod-title">Kain Ulos Tenun Asli</span>
                    <span className="prod-price">Rp 250.000</span>
                  </div>
                </div>
              </div>

              <div className="pasarku-arch-badge">
                <span>DAO / DTO Pattern • Express.js REST API</span>
              </div>
            </div>
          </div>
        );

      case 'project-inventory':
      default:
        return (
          <div className="web-thumbnail-preview inventory-preview">
            <div className="preview-chrome">
              <div className="preview-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="preview-url-bar">inventory-system.android</div>
              <span className="preview-live-tag kotlin-tag">KOTLIN</span>
            </div>

            <div className="inventory-ui-body">
              <div className="inventory-stats-row">
                <div className="inv-stat-card">
                  <span className="stat-label">TOTAL SKU</span>
                  <span className="stat-value">1,428</span>
                </div>
                <div className="inv-stat-card stat-alert">
                  <span className="stat-label">LOW STOCK</span>
                  <span className="stat-value">14</span>
                </div>
                <div className="inv-stat-card">
                  <span className="stat-label">ORDERS</span>
                  <span className="stat-value">256</span>
                </div>
              </div>

              <div className="inventory-list-mock">
                <div className="inv-item-row">
                  <span className="inv-item-indicator" />
                  <span className="inv-item-name">Scanner Barcode Wireless</span>
                  <span className="inv-item-qty">48 Qty</span>
                </div>
                <div className="inv-item-row">
                  <span className="inv-item-indicator warn" />
                  <span className="inv-item-name">Thermal Receipt Paper Roll</span>
                  <span className="inv-item-qty warn">6 Qty</span>
                </div>
              </div>

              <div className="inv-arch-badge">
                <span>MVVM • Clean Architecture • Retrofit</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="section-wrapper projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-row projects-header-row reveal-block" data-reveal="true">
          <div className="section-number-col">
            <span className="section-number">03</span>
            <span className="section-label">PROJECTS</span>
          </div>
          <div className="section-title-col">
            <div className="projects-title-wrap">
              <h2 className="section-title">
                FEATURED PROJECTS
              </h2>
            </div>
          </div>
        </div>

        {/* Projects Carousel Wrapper */}
        <div className={`projects-carousel-wrapper ${isCarousel ? 'has-carousel' : ''}`}>
          {/* Left Arrow Button (when > 3 projects) */}
          {isCarousel && (
            <button
              type="button"
              className={`projects-arrow-btn arrow-prev ${!canScrollLeft ? 'is-disabled' : ''}`}
              onClick={() => scrollByDirection('left')}
              disabled={!canScrollLeft}
              aria-label="Previous project"
              title="Previous project"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Project Grid / Carousel Track */}
          <div
            ref={scrollContainerRef}
            className={`projects-grid ${isCarousel ? 'projects-carousel-track' : ''}`}
          >
            {projects.map((project, idx) => {
              const isPlaying = playingProjectId === project.id;
              const embedUrl = getYouTubeEmbedUrl(project.youtubeUrl);

              return (
                <article
                  key={project.id}
                  className={`project-card card-surface reveal-block stagger-${idx + 1}`}
                  data-reveal="true"
                >
                  {/* Card Thumbnail / Mini-Play Box */}
                  <div className="project-thumbnail-wrapper">
                    {isPlaying && embedUrl ? (
                      /* Inline Mini Player Inside the Card Box */
                      <div className="mini-player-container">
                        <iframe
                          src={embedUrl}
                          title={`${project.title} Video Player`}
                          className="mini-player-iframe"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        <button
                          type="button"
                          className="close-mini-player-btn"
                          onClick={() => setPlayingProjectId(null)}
                          aria-label="Close video player"
                          title="Close player"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      /* Project Thumbnail (Loaded from src/assets/project-thumbnail or fallback preview) */
                      <div className="custom-web-thumbnail">
                        {getProjectThumbnail(project) ? (
                          <div className="project-thumbnail-img-box">
                            <img
                              src={getProjectThumbnail(project)!}
                              alt={project.title}
                              className="project-thumbnail-img"
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          renderWebThumbnail(project.id)
                        )}

                        {/* Play Button Overlay for Miniplay */}
                        {embedUrl && (
                          <div className="thumbnail-play-overlay">
                            <button
                              type="button"
                              className="youtube-play-btn"
                              onClick={() => setPlayingProjectId(project.id)}
                              aria-label={`Play ${project.title} demo inline`}
                              title="Play demo inside box"
                            >
                              <PlayIcon size={24} className="play-icon-svg" />
                            </button>
                          </div>
                        )}

                        {/* Top Right External Link (Live Site or Repo) */}
                        {(project.liveUrl || (project.isGithub !== false && project.repositoryUrl)) && (
                          <a
                            href={project.liveUrl || (project.isGithub !== false ? project.repositoryUrl : undefined)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="thumbnail-corner-link"
                            aria-label={`Open ${project.title}`}
                            title={project.liveUrl ? 'Visit Live Website' : 'View Repository on GitHub'}
                          >
                            <ExternalLinkIcon size={16} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="project-card-body">
                    <div className="project-tag-chips">
                      {project.categoryTags.map((tag) => (
                        <span key={tag} className="project-tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>

                    {/* Card Footer */}
                    <div className="project-card-footer">
                      <div className="project-tech-icons">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="tech-chip-item">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions-row">
                        {project.isGithub !== false && project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-repo-link"
                            aria-label="Repository"
                            title="View Source Code on GitHub"
                          >
                            <GithubIcon size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Arrow Button (when > 3 projects) */}
          {isCarousel && (
            <button
              type="button"
              className={`projects-arrow-btn arrow-next ${!canScrollRight ? 'is-disabled' : ''}`}
              onClick={() => scrollByDirection('right')}
              disabled={!canScrollRight}
              aria-label="Next project"
              title="Next project"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Carousel Pagination Dots */}
        {isCarousel && (
          <div className="projects-carousel-dots" role="tablist" aria-label="Projects slider navigation">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                className={`carousel-dot-pill ${i === activeIndex ? 'active' : ''}`}
                onClick={() => scrollToIndex(i)}
                aria-label={`Slide ${i + 1} - ${p.title}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
