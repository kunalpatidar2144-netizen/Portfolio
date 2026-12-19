import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll('[data-rv]');

    if (reduce || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.remove('rv'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '40px 0px 40px 0px' }
    );

    elements.forEach((el) => {
      el.classList.add('rv');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
