'use client';

import React, { useEffect, useRef, useState } from 'react';
import ScrollReveal, { prefersReducedMotion } from './ScrollReveal';

const STATS = [
  { value: 44, suffix: '%', label: 'Fewer shelf gaps' },
  { value: 75, suffix: '%', label: 'Shorter catalogue publication lead time' },
  { value: 60, suffix: '%', label: 'Shorter site-assessment cycle' },
  { value: 85, suffix: '%', label: 'Shorter imagery approval time' },
  { value: 50, suffix: '%', label: 'Expected reduction in staff effort per live-selling session' },
] as const;

/** Counts up once when it first scrolls into view. Server render shows the final value. */
function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString('en-US')}
      <span className="text-[#ffc502]">{suffix}</span>
    </span>
  );
}

export default function ProofStats({ dark = false, flat = false }: { dark?: boolean; flat?: boolean }) {
  if (flat) {
    return (
      <dl className="grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-5">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-3 border-b border-white/15 py-8 sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
          >
            <dd className="order-1 text-[56px] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[64px]">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
            <dt className="order-2 text-[15px] leading-snug text-[#a1a1a6]">{s.label}</dt>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-5">
      {STATS.map((s, i) => (
        <ScrollReveal key={s.label} delayMs={i * 80} variant="zoom" className="h-full last:col-span-2 lg:last:col-span-1">
          <div
            className={`flex h-full flex-col justify-between rounded-2xl p-4.5 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${
              dark
                ? 'bg-white/[0.08] shadow-[0_18px_42px_-12px_rgba(0,0,0,0.4)] backdrop-blur-xs hover:bg-white/[0.13]'
                : 'card-elevated'
            }`}
          >
            <dd
              className={`order-1 font-display text-3xl font-bold tracking-tight sm:text-5xl lg:text-5xl ${
                dark ? 'text-white' : 'text-[var(--ink)]'
              }`}
            >
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
            <dt
              className={`order-2 mt-2 text-xs font-medium leading-snug sm:mt-3 sm:text-sm ${
                dark ? 'text-white/75' : 'text-[var(--sub)]'
              }`}
            >
              {s.label}
            </dt>
          </div>
        </ScrollReveal>
      ))}
    </dl>
  );
}
