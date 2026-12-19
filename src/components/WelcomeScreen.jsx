import { useState, useRef, useEffect, useCallback } from 'react';
import DeveloperCloneScene from './DeveloperCloneScene';

export default function WelcomeScreen({ onEnter }) {
  const [isLaunching, setIsLaunching] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const cardRef = useRef(null);

  // Lock scroll on mount and reset to top
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handlePointerMove = (e) => {
    const card = cardRef.current;
    if (!card || isLaunching) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y / rect.height) - 0.5) * -14;
    const rotY = ((x / rect.width) - 0.5) * 14;
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (card && !isLaunching) {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
  };

  const handleLaunch = useCallback(() => {
    if (isLaunching) return;
    setIsLaunching(true);

    // Enforce instant scroll to top
    window.scrollTo(0, 0);
    if (onEnter) onEnter();

    // Remove overlay cleanly after the smooth transition completes
    setTimeout(() => {
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
      setIsDismissed(true);
    }, 580);
  }, [isLaunching, onEnter]);

  useEffect(() => {
    if (isLaunching || isDismissed) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleLaunch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleLaunch, isLaunching, isDismissed]);

  if (isDismissed) return null;

  return (
    <aside
      aria-label="Welcome screen"
      className={`welcome-overlay ${isLaunching ? 'launching' : ''}`}
    >
      <div className="welcome-backdrop-glow" />

      <div
        className="welcome-card glass"
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="welcome-recruiter-badge">
          <span className="pulse-dot" />
          <span>WELCOME TO MY PORTFOLIO</span>
        </div>

        <h1 className="welcome-title">
          Kunal Patidar
        </h1>

        <DeveloperCloneScene />

        <button
          type="button"
          className="btn primary welcome-btn"
          onClick={handleLaunch}
          autoFocus
        >
          <span>Enter Portfolio</span>
          <span className="welcome-btn-arrow">✦</span>
        </button>

        <span className="welcome-hint">Click button or press Enter to launch experience</span>
      </div>
    </aside>
  );
}
