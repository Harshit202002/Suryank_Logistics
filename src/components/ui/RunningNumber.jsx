'use client';

import { useState, useEffect, useRef } from 'react';

/**
 * Parses numeric strings like '₹50+ Cr.', '99%', '100+', '1,200+', '28+'
 * and extracts prefix, target number, suffix, and whether comma formatting is needed.
 */
function parseValue(valStr) {
  if (typeof valStr !== 'string') {
    return { prefix: '', number: Number(valStr) || 0, suffix: '', hasCommas: false };
  }

  // Find the first sequence of digits (including commas)
  const match = valStr.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) {
    return { prefix: '', number: 0, suffix: valStr, hasCommas: false };
  }

  const prefix = match[1] || '';
  const numRaw = match[2];
  const suffix = match[3] || '';
  const hasCommas = numRaw.includes(',');
  const number = parseInt(numRaw.replace(/,/g, ''), 10) || 0;

  return { prefix, number, suffix, hasCommas };
}

export default function RunningNumber({ value, duration = 1800, className = '' }) {
  const { prefix, number: targetNumber, suffix, hasCommas } = parseValue(String(value));
  const [current, setCurrent] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCurrent(targetNumber);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted, targetNumber]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    let animationFrameId = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth easeOutCubic curve
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(easedProgress * targetNumber);

      setCurrent(nextValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCurrent(targetNumber);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [hasStarted, targetNumber, duration]);

  const formattedNumber = hasCommas ? current.toLocaleString('en-IN') : String(current);

  return (
    <span ref={elementRef} className={className} aria-label={String(value)}>
      {prefix}
      {hasStarted ? formattedNumber : targetNumber}
      {suffix}
    </span>
  );
}

