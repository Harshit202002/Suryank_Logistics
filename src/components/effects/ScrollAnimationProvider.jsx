'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollAnimationProvider({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Mark HTML as scroll-animation ready
    document.documentElement.classList.add('js-scroll-ready');

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    // Pre-trigger 180px before entering viewport to eliminate any visible animation delay
    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '0px 0px 180px 0px',
      threshold: 0,
    });

    // Reveal elements currently on screen immediately; observe below-the-fold elements
    const winHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
    const elements = document.querySelectorAll(
      '[data-scroll], [data-reveal], .scroll-reveal'
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // If element is already in or above the visible viewport on page load/navigation, show it instantly
      if (rect.top < winHeight + 80) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}

