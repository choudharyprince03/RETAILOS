'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Port of the design-taste "liquid-type" moment. A headline ripples like type
 * seen through water wherever the pointer crosses it, then settles back to
 * crisp text. One SVG displacement filter, applied only while the ripple is
 * alive. Plain text on touch screens, under reduced motion, and without script.
 */
let uid = 0;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function LiquidHeading({
  children,
  className = '',
  strength = 1,
  radius = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const type = ref.current;
    if (!type) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 640;
    if (reduced || coarse || typeof SVGFEDisplacementMapElement === 'undefined') return;

    const str = clamp(strength, 0.3, 1.6);
    const reach = clamp(radius, 0.1, 0.6);
    const ns = 'http://www.w3.org/2000/svg';
    const id = `lt-${++uid}`;
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;pointer-events:none';
    svg.innerHTML = `<filter id="${id}" x="-5%" y="-20%" width="110%" height="140%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.013" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    document.body.append(svg);
    const turb = svg.querySelector('feTurbulence') as SVGElement;
    const disp = svg.querySelector('feDisplacementMap') as SVGElement;

    let energy = 0;
    let raf = 0;
    let on = false;
    let lastX = 0;
    let lastY = 0;
    let hasLast = false;
    let t0 = 0;
    let px = 0.5;

    const apply = () => {
      const sc = Math.min(44, energy) * str;
      if (sc < 0.6) {
        if (on) {
          type.style.filter = '';
          on = false;
        }
        return false;
      }
      disp.setAttribute('scale', sc.toFixed(1));
      const dx = 0.006 + (px - 0.5) * 0.002;
      const dy = 0.013 + Math.sin(t0 / 700) * 0.003;
      turb.setAttribute('baseFrequency', `${dx.toFixed(4)} ${dy.toFixed(4)}`);
      if (!on) {
        type.style.filter = `url(#${id})`;
        on = true;
      }
      return true;
    };
    const tick = (now: number) => {
      raf = 0;
      t0 = now;
      energy *= 0.93;
      if (apply()) raf = requestAnimationFrame(tick);
      else energy = 0;
    };
    const move = (e: PointerEvent) => {
      const r = type.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside =
        x > -r.width * 0.04 && x < r.width * 1.04 && y > -r.height * 0.2 && y < r.height * 1.2;
      if (!inside) {
        hasLast = false;
        return;
      }
      px = clamp(x / r.width);
      if (hasLast) {
        const v = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        energy = Math.min(44, energy + Math.min(9, v * 0.3) * (0.5 + reach));
      }
      lastX = e.clientX;
      lastY = e.clientY;
      hasLast = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      hasLast = false;
    };

    type.addEventListener('pointermove', move, { passive: true });
    type.addEventListener('pointerleave', leave);
    return () => {
      type.removeEventListener('pointermove', move);
      type.removeEventListener('pointerleave', leave);
      if (raf) cancelAnimationFrame(raf);
      type.style.filter = '';
      svg.remove();
    };
  }, [strength, radius]);

  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  );
}
