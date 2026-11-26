import { useEffect } from 'react';

/**
 * Animates `.reveal` elements into view using IntersectionObserver without a global
 * document.body MutationObserver, keeping typing/filtering/route switches fast.
 */
export default function useRevealOnScroll(routeKey) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const targets = document.querySelectorAll('.reveal:not(.is-visible)');
    if (targets.length === 0) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    const frameId = window.requestAnimationFrame(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      io.disconnect();
    };
  }, [routeKey]);
}
