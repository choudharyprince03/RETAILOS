'use client';

import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Lean scroll-reveal motion for pages other than the home page (no hero timeline).
 * Opt in with data-m="up|card|stat". `deps` re-runs it when the content set changes (e.g. filters).
 * Hidden-until-revealed state lives in globals.css under `.m-on` (never set for reduced motion).
 */
export function useRevealMotion(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const batch = (sel: string, y: number, duration: number, stagger: number) => {
          const els = gsap.utils.toArray<HTMLElement>(sel, root.current as Element);
          if (!els.length) return;
          gsap.set(els, { y });
          ScrollTrigger.batch(els, {
            start: 'top 92%',
            once: true,
            onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration, ease: 'power3.out', stagger }),
          });
        };
        batch('[data-m="up"]', 34, 0.9, 0.1);
        batch('[data-m="card"]', 40, 0.9, 0.08);
        batch('[data-m="stat"]', 28, 0.8, 0.08);

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        document.fonts?.ready.then(refresh);
        return () => window.removeEventListener('load', refresh);
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: deps }
  );
}
