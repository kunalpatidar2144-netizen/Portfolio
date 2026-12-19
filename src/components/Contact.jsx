import { useState } from 'react';

export default function Contact({ email = 'kunalpatidar2144@gmail.com' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const el = document.getElementById('email');
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
      }
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="gutter">
        <div className="glass rv" data-rv>
          <p className="eyebrow">Get in Touch</p>
          <h2>Let's build something extraordinary together.</h2>
          <p style={{ color: 'var(--muted)', marginTop: '0.5rem', fontSize: '1rem' }}>
            Based in Indore, Madhya Pradesh · Open to full-time roles, internships &amp; freelance projects
          </p>
          <div className="mail">
            <span className="email" id="email">
              {email}
            </span>
            <button
              className="btn primary"
              type="button"
              onClick={handleCopy}
            >
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
            <a
              href={`mailto:${email}`}
              className="btn sm"
              style={{ textDecoration: 'none' }}
            >
              Send an Email ↗
            </a>
          </div>
          <div className="socials">
            <a
              href="https://github.com/kunalpatidar2144-netizen"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              GitHub (kunalpatidar2144-netizen)
            </a>
            <a
              href="https://www.linkedin.com/in/kunal-patidar-99897a339"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              LinkedIn (kunal-patidar)
            </a>
            <a
              href="https://instagram.com/kunal.__08_"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              Instagram (@kunal.__08_)
            </a>
            <a
              href="tel:+919039254469"
              className="social-pill"
            >
              +91-9039254469
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
