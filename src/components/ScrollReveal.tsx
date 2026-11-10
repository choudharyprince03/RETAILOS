'use client';

import React, { useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------
   Shared scroll engine
   One passive scroll/resize listener + one rAF loop drives every
   scroll-linked element on the page (instead of one listener each).
   ------------------------------------------------------------------ */

type ScrollSubscriber = () => boolean; // return true while still animating

const subscribers = new Set<ScrollSubscriber>();
let rafId = 0;
let listening = false;

function runFrame() {
  rafId = 0;
  let needsMore = false;
  subscribers.forEach((fn) => {
    if (fn()) needsMore = true;
  });
  if (needsMore) rafId = requestAnimationFrame(runFrame);
}

function requestFrame() {
  if (!rafId) rafId = requestAnimationFrame(runFrame);
}

export function subscribeScroll(fn: ScrollSubscriber) {
  subscribers.add(fn);
  if (!listening && typeof window !== 'undefined') {
    window.addEventListener('scroll', requestFrame, { passive: true });
    window.addEventListener('resize', requestFrame, { passive: true });
    listening = true;
  }
  requestFrame();
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && listening) {
      window.removeEventListener('scroll', requestFrame);
      window.removeEventListener('resize', requestFrame);
      listening = false;
    }
  };
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

/* ------------------------------------------------------------------
   ScrollReveal
   Crisp, zero-blur, hardware-accelerated entrance animation that
   triggers slightly ahead of the viewport so text and cards are
   immediately sharp in both light and dark modes.
   ------------------------------------------------------------------ */

type RevealVariant = 'up' | 'left' | 'right' | 'zoom' | 'fade';

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  /** Live scroll-linked vertical parallax offset in px (e.g. -18 or 18) */
  parallaxY?: number;
  /** Horizontal entrance direction/offset (negative = from left, positive = from right) */
  shiftX?: number;
  /** Kept for prop compatibility */
  scaleFrom?: number;
  /** Entrance style; inferred from shiftX when omitted */
  variant?: RevealVariant;
}

export default function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
  parallaxY = 0,
  shiftX = 0,
  variant,
}: ScrollRevealProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  const resolvedVariant: RevealVariant =
    variant ?? (shiftX < 0 ? 'left' : shiftX > 0 ? 'right' : 'up');

  const cappedDelay = Math.min(Math.max(0, delayMs), 550);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    if (prefersReducedMotion()) {
      setVisible(true);
      return;
    }

    const rect = outer.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.top > vh * 0.9) {
      setVisible(false);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -44px 0px' }
    );
    io.observe(outer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!parallaxY || prefersReducedMotion()) return;
    const el = innerRef.current;
    const host = outerRef.current;
    if (!el || !host) return;

    return subscribeScroll(() => {
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (r.bottom < -120 || r.top > vh + 120) return false;
      const progress = ((r.top + r.height * 0.5) / vh - 0.5) * 2; // -1 .. 1
      const y = Math.max(-40, Math.min(40, progress * parallaxY));
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      return false;
    });
  }, [parallaxY]);

  return (
    <div
      ref={outerRef}
      style={{ transitionDelay: visible && cappedDelay ? `${cappedDelay}ms` : '0ms' }}
      data-variant={resolvedVariant}
      className={`reveal-outer ${visible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {parallaxY ? (
        <div ref={innerRef} className="h-full will-change-transform">
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
