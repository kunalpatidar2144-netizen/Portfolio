import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'work', 'skills', 'experience', 'certificates'];
    let ticking = false;

    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveSection('hero');
        ticking = false;
        return;
      }

      const offset = 180;
      let current = 'hero';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActive();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#top', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Certificates', href: '#certificates', id: 'certificates' },
  ];

  return (
    <header className="site">
      <div className="gutter">
        <div className="pill">
          <a className="brand" href="#top">
            <b>Kunal</b>
          </a>
          <nav className="nav" aria-label="Sections">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={activeSection === link.id ? 'active' : ''}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <a className="btn primary sm" href="#contact">
            Let's talk
          </a>
        </div>
      </div>
    </header>
  );
}
