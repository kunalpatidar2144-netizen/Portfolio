import { useEffect, useRef } from 'react';

const projects = [
  {
    artTitle: 'Mentorship Platform',
    image: '/projects/mentorship-platform.jpg',
    meta: 'Real-Time Full-Stack · 2026',
    title: '1-on-1 Mentorship Platform',
    description:
      'Developed a full-stack web application connecting mentors and students through one-on-one online sessions. Features include real-time chat, video calling, collaborative code editor, and role-based dashboards.',
    tags: ['React.js', 'Node.js', 'Express.js', 'Supabase', 'Socket.IO', 'WebRTC', 'Yjs'],
    link: 'https://github.com/kunalpatidar2144-netizen/1-on-1-Mentorship--Platform',
    liveUrl: 'https://1-on-1-mentorship-platform-two.vercel.app/'
  },
  {
    artTitle: 'Student Portal',
    image: '/projects/student-management.jpg',
    meta: 'Full-Stack Management · 2024',
    title: 'Student Management System',
    description:
      'A comprehensive role-based portal with Super Admin, Admin, and Staff dashboards. Implements student assignment, attendance tracking, secure document handling, and role-based access control.',
    tags: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'RBAC Auth'],
    link: 'https://github.com/kunalpatidar2144-netizen',
    liveUrl: 'https://student-srm-nine.vercel.app/'
  },
  {
    artTitle: 'DevFlow OS',
    image: '/projects/devflow-os.jpg',
    meta: 'Full-Stack & Generative AI · 2026',
    title: 'DevFlow OS – AI Productivity Platform',
    description:
      'A full-stack platform combining AI assistance, task management, calendar, and chat history. Features an AI Assistant, AI Brain (RAG), AI Summary, and AI Quiz modules with MongoDB & REST APIs.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Generative AI', 'REST APIs'],
    link: 'https://github.com/kunalpatidar2144-netizen'
  },
  {
    artTitle: 'AI Thumbnail Generator',
    image: '/projects/ai-thumbnail-generator.jpg',
    meta: 'AI Web Platform · 2025',
    title: 'AI Thumbnail Generator',
    description:
      'An AI-powered thumbnail generation web application for creating eye-catching, professional thumbnails. Features image upload, dynamic text customization, live preview, and fast download.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'AI APIs', 'Tailwind CSS'],
    link: 'https://github.com/kunalpatidar2144-netizen'
  }
];

export default function Work() {
  const itemRefs = useRef([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    let ticking = false;

    const updateStackDepth = () => {
      const total = projects.length;
      const isDesktop = window.innerWidth >= 768;
      const baseTop = isDesktop ? 88 : 76;
      const stepOffset = isDesktop ? 18 : 12;

      for (let i = 0; i < total; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        let depth = 0;
        for (let j = i + 1; j < total; j++) {
          const nextItem = itemRefs.current[j];
          if (!nextItem) continue;

          const nextStickyTop = baseTop + j * stepOffset;
          const rect = nextItem.getBoundingClientRect();
          const dist = rect.top - nextStickyTop;
          const range = isDesktop ? 320 : 220;
          const progress = Math.max(0, Math.min(1, 1 - dist / range));
          depth += progress;
        }

        const scale = Math.max(0.86, 1 - depth * 0.042);
        const dim = Math.min(0.45, depth * 0.16);
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.setProperty('--dim', dim.toFixed(3));
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateStackDepth);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateStackDepth();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handlePointerMove = (e, idx) => {
    if (e.pointerType === 'touch') return;
    const card = cardRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="work">
      <div className="gutter">
        <p className="eyebrow rv" data-rv>
          Selected Projects
        </p>
        <h2 className="rv" data-rv>
          Featured work.
        </h2>

        <div className="work-stack">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="work-stack-item"
              style={{ '--idx': idx }}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
            >
              <article
                className="card stack-card"
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onPointerMove={(e) => handlePointerMove(e, idx)}
              >
                <div className="art">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="art-img"
                    loading="lazy"
                  />
                  <span className="art-badge">0{idx + 1} · {project.artTitle}</span>
                </div>
                <div className="body">
                  <div className="stack-top-row">
                    <span className="meta">{project.meta}</span>
                    <span className="stack-index">
                      0{idx + 1} / 0{projects.length}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="stack-footer-row">
                    <ul className="tags">
                      {project.tags.map((tag, i) => (
                        <li key={i}>{tag}</li>
                      ))}
                    </ul>
                    <div className="stack-actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn primary sm stack-link"
                        >
                          Live Demo ↗
                        </a>
                      )}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn sm stack-link"
                      >
                        Source ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <p
          className="note"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginTop: '2.5rem'
          }}
        >
          <span>Want to explore more source code and open-source experiments?</span>
          <a
            href="https://github.com/kunalpatidar2144-netizen"
            target="_blank"
            rel="noopener noreferrer"
            className="btn sm"
            style={{ textDecoration: 'none' }}
          >
            Visit GitHub Profile ↗
          </a>
        </p>
      </div>
    </section>
  );
}
