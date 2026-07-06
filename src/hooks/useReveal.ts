import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from './useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
}

/**
 * Reveals direct children (or the element itself) as they scroll into view.
 * Uses a GSAP batch so many elements share a single ScrollTrigger.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  { y = 40, duration = 0.9, stagger = 0.08, delay = 0, start = 'top 85%' }: RevealOptions = {},
) {
  const ref = useRef<T>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.dataset.revealChildren
      ? Array.from(el.children)
      : [el];

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [y, duration, stagger, delay, start, reduced]);

  return ref;
}
