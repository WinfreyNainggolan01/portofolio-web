import React, { useState, useEffect, useCallback } from 'react';
import './CertificationsSection.css';
import type { CertificationItem } from '../types/portfolio';
import { X, Download } from 'lucide-react';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

const certLogoModules = import.meta.glob<{ default: string }>(
  '../assets/certification/logo-*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
);

function getCertLogo(cert: CertificationItem): string | undefined {
  if (cert.logoImage) return cert.logoImage;

  const idLower = cert.id.toLowerCase();
  const issuerLower = cert.issuer.toLowerCase();
  const nameLower = cert.name.toLowerCase();

  for (const [path, mod] of Object.entries(certLogoModules)) {
    const filename = path.split('/').pop()?.toLowerCase() || '';
    const key = filename.replace(/^logo-/, '').replace(/\.[^.]+$/, '');
    if (
      idLower.includes(key) ||
      issuerLower.includes(key) ||
      nameLower.includes(key) ||
      (key === 'bwa' && (issuerLower.includes('angga') || nameLower.includes('laravel'))) ||
      (key === 'bnsp' && (issuerLower.includes('bnsp') || issuerLower.includes('vsga')))
    ) {
      return mod.default;
    }
  }

  return undefined;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ certifications }) => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const closeCertModal = useCallback(() => {
    setSelectedCert(null);
  }, []);

  // Keyboard navigation: Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCertModal();
      }
    };

    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert, closeCertModal]);

  const renderBadgeLogo = (cert: CertificationItem) => {
    const logoSrc = getCertLogo(cert);

    if (logoSrc) {
      return (
        <div className="cert-logo-box cert-img-box">
          <img
            src={logoSrc}
            alt={cert.issuer || cert.name}
            className="cert-logo-img"
            loading="lazy"
          />
        </div>
      );
    }

    switch (cert.badgeType) {
      case 'aws':
        return (
          <div className="cert-logo-box cert-aws-logo">
            <svg viewBox="0 0 40 30" width="38" height="28" fill="#ff9900">
              <path d="M11.6 13.5c-.3 0-.6.1-.9.3-.3.2-.4.4-.4.7 0 .3.1.5.3.7.2.2.5.3.8.3.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1v-.4h-1.4zm6.7 5.7h-2.1v-1.1c-.5.5-1 .8-1.5 1.1-.5.2-1.1.4-1.8.4-1 0-1.8-.3-2.4-.8-.6-.5-.9-1.3-.9-2.2 0-1 .4-1.8 1.1-2.4.7-.6 1.7-.9 3-.9h2.3v-.5c0-.6-.2-1.1-.6-1.4-.4-.3-1-.5-1.7-.5-.6 0-1.1.1-1.6.4-.5.2-.8.6-.9 1.1h-2.1c.1-.9.6-1.7 1.4-2.3.8-.6 1.9-.9 3.3-.9 1.5 0 2.6.4 3.4 1.1.8.7 1.2 1.8 1.2 3.2v4.8h.6zm-11-2.2c-.2.2-.4.4-.7.5-.3.1-.7.2-1.1.2-.5 0-.9-.1-1.2-.3-.3-.2-.4-.5-.4-.9 0-.4.2-.8.5-1 .3-.3.8-.4 1.4-.4h1.5v1.9zm24.7 2.2h-2.3l-2.7-8.8-2.7 8.8h-2.3l-3.5-10.7h2.3l2.4 8 2.6-8h2.4l2.6 8 2.4-8h2.3l-3.5 10.7z" />
            </svg>
          </div>
        );
      case 'gcp':
        return (
          <div className="cert-logo-box cert-gcp-logo">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path fill="#ea4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.8C6.5 7.1 9 5 12 5z" />
              <path fill="#4285f4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.2c-.3 1.4-1.1 2.6-2.3 3.4l3.7 2.8c2.2-2 3.4-5 3.4-8.4z" />
              <path fill="#fbbc05" d="M5.6 14.9c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.9 7.5C.7 9.8 0 12.3 0 15s.7 5.2 1.9 7.5l3.7-2.8c-.3-.7-.5-1.5-.5-2.3z" />
              <path fill="#34a853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.8c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.1L1.9 16c1.8 3.7 5.6 7 10.1 7z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="cert-logo-box cert-default-logo">
            <span>CERT</span>
          </div>
        );
    }
  };

  return (
    <section id="certifications" className="section-wrapper certifications-section">
      <div className="container">
        {/* Section Header with reveal */}
        <div className="section-header-row reveal-block" data-reveal="true">
          <div className="section-number-col">
            <span className="section-number">06</span>
            <span className="section-label">CERTIFICATIONS</span>
          </div>
          <div className="section-title-col">
            <div className="cert-title-wrap">
              <div>
                <h2 className="section-title">
                  MY CERTIFICATIONS
                </h2>
                <p className="section-subtitle">
                  Tools and credentials that validate engineering skills.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Grid with reveal */}
        <div className="certifications-grid">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id}
              className={`certification-card card-surface reveal-block stagger-${idx + 1}`}
              data-reveal="true"
              onClick={() => setSelectedCert(cert)}
              role="button"
              tabIndex={0}
              aria-label={`Lihat sertifikat ${cert.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
            >
              {renderBadgeLogo(cert)}

              <div className="cert-info-content">
                <h3 className="cert-name">{cert.name}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-date">{cert.issueDate}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Image Lightbox Modal */}
      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={closeCertModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            className="cert-modal-container card-surface"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="cert-modal-header">
              <div className="cert-modal-header-top">
                <div className="cert-modal-meta">
                  <span className="cert-modal-badge">{selectedCert.issueDate}</span>
                  <span className="cert-modal-issuer">{selectedCert.issuer}</span>
                </div>
                <div className="cert-modal-actions">
                  <button
                    type="button"
                    className="cert-modal-close-btn"
                    onClick={closeCertModal}
                    aria-label="Tutup sertifikat"
                    title="Tutup (Esc)"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <h3 id="cert-modal-title" className="cert-modal-title">
                {selectedCert.name}
              </h3>
            </div>

            {/* Modal Certificate Display (PDF or Image) */}
            <div className="cert-modal-body">
              {selectedCert.certificatePdf || selectedCert.certificateImage ? (
                Boolean(
                  selectedCert.certificatePdf ||
                  selectedCert.certificateImage?.toLowerCase().endsWith('.pdf')
                ) ? (
                  <div className="cert-pdf-frame">
                    <object
                      data={`${selectedCert.certificatePdf || selectedCert.certificateImage}#view=FitH`}
                      type="application/pdf"
                      className="cert-pdf-object"
                    >
                      <iframe
                        src={`${selectedCert.certificatePdf || selectedCert.certificateImage}#view=FitH`}
                        title={selectedCert.name}
                        className="cert-pdf-iframe"
                      >
                        <div className="cert-pdf-fallback">
                          <p>Preview PDF tidak didukung langsung oleh browser ini.</p>
                          <a
                            href={selectedCert.certificatePdf || selectedCert.certificateImage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cert-download-fallback-btn"
                          >
                            <Download size={16} /> Buka / Unduh Dokumen PDF
                          </a>
                        </div>
                      </iframe>
                    </object>
                  </div>
                ) : (
                  <div className="cert-image-frame">
                    <img
                      src={selectedCert.certificateImage}
                      alt={selectedCert.name}
                      className="cert-full-image"
                      loading="lazy"
                    />
                  </div>
                )
              ) : (
                <div className="cert-image-fallback">
                  <p>Dokumen sertifikat belum tersedia di folder src/assets/certification</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
