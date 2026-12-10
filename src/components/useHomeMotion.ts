'use client';

import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * All home-page motion in one place. Elements opt in with data attributes:
 *   data-m="eyebrow|word|sub|cta|proof|hero-img|up|col|gets|tile|stat|week|draw"
 *   data-mx="hero-copy|hero-img-inner|tile-par|magnet"  (never hidden by CSS)
 * The pre-hydration hidden state lives in globals.css under `.m-on`, which the
 * layout script only adds when the user has not asked for reduced motion.
 */
export function useHomeMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = <T extends Element = HTMLElement>(sel: string) =>
          gsap.utils.toArray<T>(sel, root.current as Element);

        /* ---------- Hero entrance timeline ---------- */
        const words = q('[data-m="word"]');
        gsap.set(words, { yPercent: 115 });
        gsap.set(q('[data-m="hero-img"]'), { clipPath: 'inset(5% 5% 5% 5% round 44px)' });
        gsap.set(q('[data-mx="hero-img-inner"]'), { scale: 1.12 });

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.fromTo('[data-m="eyebrow"]', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 })
          .to(words, { autoAlpha: 1, yPercent: 0, duration: 1.1, stagger: 0.055 }, 0.1)
          .fromTo('[data-m="sub"]', { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, '-=0.7')
          .fromTo(
            '[data-m="cta"]',
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 },
            '-=0.65'
          )
          .fromTo('[data-m="proof"]', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, '-=0.55')
          .to(
            '[data-m="hero-img"]',
            {
              autoAlpha: 1,
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              duration: 1.4,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
            },
            '-=1.1'
          )
          .to('[data-mx="hero-img-inner"]', { scale: 1, duration: 1.6, ease: 'power3.out' }, '<');

        /* ---------- Scroll reveals ---------- */
        const batch = (sel: string, from: gsap.TweenVars, to: gsap.TweenVars, stagger = 0.1) => {
          const els = q(sel);
          if (!els.length) return;
          gsap.set(els, from);
          ScrollTrigger.batch(els, {
            start: 'top 90%',
            once: true,
            onEnter: (batchEls) =>
              gsap.to(batchEls, { autoAlpha: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.out', stagger, ...to }),
          });
        };
        batch('[data-m="up"]', { y: 36 }, {}, 0.1);
        batch('[data-m="col"]', { y: 56 }, { duration: 1 }, 0.12);
        batch('[data-m="gets"]', { y: 14 }, { duration: 0.7 }, 0.05);
        batch('[data-m="stat"]', { y: 40 }, { duration: 1 }, 0.1);
        batch('[data-m="week"]', { y: 28 }, { duration: 0.8 }, 0.09);

        // Hairline that draws across the engagement-model row
        q('[data-m="draw"]').forEach((el) => {
          gsap.set(el, { autoAlpha: 1, scaleX: 0, transformOrigin: 'left center' });
          gsap.to(el, {
            scaleX: 1,
            duration: 1.3,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });

        // Solution tiles: clip-path wipe + inner image settle
        q('[data-m="tile"]').forEach((tile, i) => {
          const img = tile.querySelector('[data-mx="tile-par"]');
          gsap.set(tile, { clipPath: 'inset(10% 6% 10% 6% round 36px)', y: 30 });
          const t = gsap.timeline({
            scrollTrigger: { trigger: tile, start: 'top 90%', once: true },
            delay: (i % 3) * 0.08,
          });
          t.to(tile, {
            autoAlpha: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0% round 28px)',
            duration: 1.2,
            ease: 'power3.out',
            clearProps: 'clipPath',
          });
          if (img) t.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.6, ease: 'power3.out' }, 0);
        });

        /* ---------- Desktop-only: scroll-linked motion + magnetic buttons ---------- */
        const desk = gsap.matchMedia();
        desk.add('(min-width: 768px) and (hover: hover)', () => {
          const heroImg = q('[data-m="hero-img"]')[0];
          const heroInner = q('[data-mx="hero-img-inner"]')[0];
          if (heroImg && heroInner) {
            gsap.fromTo(
              heroInner,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: 'none',
                scrollTrigger: { trigger: heroImg, start: 'top bottom', end: 'bottom top', scrub: true },
              }
            );
          }
          const heroCopy = q('[data-mx="hero-copy"]')[0];
          if (heroCopy) {
            gsap.to(heroCopy, {
              y: -48,
              autoAlpha: 0.2,
              ease: 'none',
              scrollTrigger: { trigger: heroCopy, start: 'top 12%', end: 'bottom top', scrub: true },
            });
          }
          q('[data-mx="tile-par"]').forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
              }
            );
          });

          const cleanups: Array<() => void> = [];
          q('[data-mx="magnet"]').forEach((el) => {
            const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
            const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.25);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', leave);
            cleanups.push(() => {
              el.removeEventListener('pointermove', move);
              el.removeEventListener('pointerleave', leave);
            });
          });
          return () => cleanups.forEach((fn) => fn());
        });

        // Images and fonts shift layout after first paint
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        document.fonts?.ready.then(refresh);

        return () => {
          desk.revert();
          window.removeEventListener('load', refresh);
        };
      });

      return () => mm.revert();
    },
    { scope: root }
  );
}
