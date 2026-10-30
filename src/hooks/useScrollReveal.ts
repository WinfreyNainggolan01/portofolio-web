import { useEffect } from 'react';

/**
 * Hook to manage scroll reveals with IntersectionObserver
 * strictly following PRD_Animasi_Portofolio_Software_Engineer_DevOps.md.
 * 
 * - Progressive enhancement: Content is visible by default.
 * - Activates only when JS and IntersectionObserver are present.
 * - Respects prefers-reduced-motion.
 * - Reveals each item once (one-shot). No repeating on scroll up/down.
 */
export function useScrollReveal() {
  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.documentElement.classList.add('reduced-motion');
      return;
    }

    // Enable motion styles once JS is running
    document.documentElement.classList.add('motion-enabled');

    if (!('IntersectionObserver' in window)) {
      return;
    }

    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.setAttribute('data-visible', 'true');
          observer.unobserve(target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    const revealElements = document.querySelectorAll('[data-reveal="true"]');
    revealElements.forEach((el) => {
      if (!el.getAttribute('data-visible')) {
        el.setAttribute('data-visible', 'false');
      }
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}
