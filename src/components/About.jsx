import { useState, useEffect, useRef } from 'react';

function Counter({ end, suffix = '+', decimals = 0 }) {
  const [val, setVal] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? end
      : 0
  );
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let frameId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const t0 = performance.now();
            const duration = 1500;

            const animate = (t) => {
              const p = Math.min(1, (t - t0) / duration);
              const ease = 1 - Math.pow(1 - p, 3);
              const current = end * ease;
              setVal(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current));
              if (p < 1) {
                frameId = requestAnimationFrame(animate);
              }
            };
            frameId = requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [end, decimals]);

  return (
    <span ref={ref}>
      {decimals > 0 ? val.toFixed(decimals) : val}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="gutter">
        <p className="eyebrow rv" data-rv>
          About Me
        </p>
        <h2 className="rv" data-rv>
          Crafting scalable web solutions with MERN &amp; AWS.
        </h2>
        <div className="about">
          <div className="glass rv" data-rv>
            <p>
              I am a Computer Science Engineering student at <strong>Medi-Caps University, Indore</strong> (2022–2026), passionate about building modern web applications with depth, responsiveness, and performance.
            </p>
            <p>
              My expertise spans the <strong>MERN stack</strong> (React.js, Node.js, Express.js, MongoDB), Tailwind CSS, and cloud deployment on <strong>AWS</strong> (EC2, S3, Lambda, VPC). I also have practical experience integrating Generative AI capabilities (RAG, prompt APIs) into web platforms to deliver smart user experiences.
            </p>
          </div>
          <div className="glass stats rv" data-rv style={{ '--d': '.1s', padding: '1.5rem' }}>
            <div className="stat">
              <b>
                <Counter end={7.51} suffix="" decimals={2} />
                <small className="stat-unit">CGPA</small>
              </b>
              <span>Medi-Caps University (B.Tech CSE)</span>
            </div>
            <div className="stat">
              <b>
                <Counter end={5} suffix="+" />
              </b>
              <span>Web &amp; Full-Stack Projects</span>
            </div>
            <div className="stat">
              <b>
                <Counter end={100} suffix="%" />
              </b>
              <span>Cloud &amp; Mobile Responsive</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
