'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useFilm } from './SiteShell';
import { FILMS, filmUrls, warmFilm } from '@/data/films';

/** "Our solutions in action": four 16:9 posters. Video bytes start loading when a card is hovered/touched, or when the section is on screen and the browser is idle. Lives inside `.home`. */
export default function SolutionFilms() {
  const openFilm = useFilm();
  const section = useRef<HTMLElement | null>(null);

  /* Once the section nears the viewport, warm the first film when idle; the others warm on hover/focus/touch. */
  useEffect(() => {
    const el = section.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const run = () => warmFilm(FILMS[0]);
        if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2000 });
        else setTimeout(run, 500);
      },
      { rootMargin: '300px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} id="films" aria-labelledby="films-h" className="bg-[var(--a-fill)] py-20 sm:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <h2 id="films-h" data-m="up" className="a-h2 mx-auto max-w-3xl text-center">
          Our solutions <span className="text-[var(--a-blue)]">in action</span>
        </h2>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2">
          {FILMS.map((f) => (
            <li key={f.key}>
              <button
                  type="button"
                  onClick={() => openFilm(f.key)}
                  onPointerEnter={() => warmFilm(f)}
                  onFocus={() => warmFilm(f)}
                  onTouchStart={() => warmFilm(f)}
                  aria-label={`Play film: ${f.title}`}
                  className="a-tile group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--a-blue)]"
                >
                  <div
                    data-m="tile"
                    className="relative aspect-video overflow-hidden rounded-[28px] bg-[#0b0b0f] shadow-[0_2px_24px_rgba(0,0,0,0.08)] sm:rounded-[32px]"
                  >
                    <Image
                      src={filmUrls(f).poster}
                      alt=""
                      fill
                      sizes="(min-width: 1200px) 560px, (min-width: 640px) 46vw, 100vw"
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="a-glass absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110"
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                    <span className="a-glass absolute bottom-3 right-3 rounded-full px-3 py-1 text-[12px] font-medium tabular-nums text-white sm:bottom-4 sm:right-4">
                      {f.duration}
                    </span>
                  </div>
                  <div data-m="up" className="px-1 pt-5">
                    <h3 className="text-[22px] font-semibold tracking-[-0.025em] sm:text-[24px]">{f.title}</h3>
                    <p className="a-sub mt-1.5 text-[16px] leading-snug tracking-[-0.01em]">{f.description}</p>
                  </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
