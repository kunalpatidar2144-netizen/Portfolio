import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  const isEduDron = cert.type === 'edudron';

  return createPortal(
    <div className="modal-backdrop" onClick={onClose} aria-modal="true" role="dialog">
      <div className="modal-box glass" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className={`aws-cert-card ${isEduDron ? 'edudron-cert-card' : ''}`}>
          <div className="aws-cert-top">
            {isEduDron ? (
              <div className="partner-brand-row">
                <span className="partner-tag nasscom">nasscom</span>
                <span className="partner-dot">•</span>
                <span className="partner-tag datagami">Datagami</span>
                <span className="partner-dot">•</span>
                <span className="partner-tag ibm">IBM Gold Partner</span>
              </div>
            ) : (
              <div className="aws-brand-badge">
                <span className="aws-brand-text">aws</span>
                <span className="aws-academy-text">academy</span>
              </div>
            )}
          </div>

          <div className="aws-cert-main">
            <span className="aws-cert-for">Certificate of Completion awarded to</span>
            <h2 className="aws-recipient-name">KUNAL PATIDAR</h2>
            <h3 className="aws-cert-title">{cert.title}</h3>

            <div className="aws-cert-meta-grid">
              <div className="aws-meta-item">
                <span className="aws-meta-label">Training Hours</span>
                <span className="aws-meta-value">{cert.hours}</span>
              </div>
              <div className="aws-meta-item">
                <span className="aws-meta-label">{isEduDron ? 'Conducted Period' : 'Issued on'}</span>
                <span className="aws-meta-value">{cert.issueDate}</span>
              </div>
              {cert.certNumber && (
                <div className="aws-meta-item">
                  <span className="aws-meta-label">Certificate No.</span>
                  <span className="aws-meta-value cert-code">{cert.certNumber}</span>
                </div>
              )}
            </div>

            <p className="aws-cert-desc">{cert.description}</p>

            <div className="aws-skills-wrap">
              <span className="aws-meta-label">Skills &amp; Technologies:</span>
              <ul className="tags" style={{ marginTop: '0.4rem' }}>
                {cert.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="aws-cert-footer">
            <div className="aws-badge-status">
              <span className="cert-verified-pill">✓ Verified Credential</span>
            </div>
            <div className="aws-cert-actions">
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary sm"
              >
                {cert.verifyLabel}
              </a>
              <button type="button" className="btn sm" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
