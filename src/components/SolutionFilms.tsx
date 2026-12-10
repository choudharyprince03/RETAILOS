'use client';

import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useFilm } from './SiteShell';
import { FILMS, filmUrls } from '@/data/films';

/** "Our solutions in action": four 16:9 posters. No video bytes load until one is opened. Lives inside `.home`. */
export default function SolutionFilms() {
  const openFilm = useFilm();

  return (
    <section id="films" aria-labelledby="films-h" className="bg-[var(--a-fill)] py-20 sm:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <ScrollReveal variant="up">
          <h2 id="films-h" className="a-h2 mx-auto max-w-3xl text-center">
            Our solutions <span className="text-[var(--a-blue)]">in action</span>
          </h2>
        </ScrollReveal>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2">
          {FILMS.map((f, i) => (
            <li key={f.key}>
              <ScrollReveal variant="up" delayMs={(i % 2) * 90} className="h-full">
                <button
                  type="button"
                  onClick={() => openFilm(f.key)}
                  aria-label={`Play film: ${f.title}`}
                  className="a-tile group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--a-blue)]"
                >
                  <div className="relative aspect-video overflow-hidden rounded-[28px] bg-[#0b0b0f] shadow-[0_2px_24px_rgba(0,0,0,0.08)] sm:rounded-[32px]">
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
                  <div className="px-1 pt-5">
                    <h3 className="text-[22px] font-semibold tracking-[-0.025em] sm:text-[24px]">{f.title}</h3>
                    <p className="a-sub mt-1.5 text-[16px] leading-snug tracking-[-0.01em]">{f.description}</p>
                  </div>
                </button>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
