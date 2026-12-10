'use client';

import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useFilm } from './SiteShell';
import { FILMS, filmUrls } from '@/data/films';

/** "Our solutions in action": four 16:9 thumbnails. No video bytes load until one is opened. */
export default function SolutionFilms() {
  const openFilm = useFilm();

  return (
    <section id="films" aria-labelledby="films-h" className="py-14 sm:py-22 lg:py-26">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <ScrollReveal variant="up">
          <h2
            id="films-h"
            className="max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-balance text-[var(--ink)] sm:text-4xl lg:text-[42px]"
          >
            Our solutions <span className="mark">in action</span>
          </h2>
        </ScrollReveal>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {FILMS.map((f, i) => (
            <li key={f.key}>
              <ScrollReveal variant="up" delayMs={(i % 2) * 90} className="h-full">
                <button
                  type="button"
                  onClick={() => openFilm(f.key)}
                  aria-label={`Play film: ${f.title}`}
                  className="card-elevated group block h-full w-full overflow-hidden rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1756d7]"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#0B132B]">
                    <Image
                      src={filmUrls(f).poster}
                      alt=""
                      fill
                      sizes="(min-width: 1200px) 560px, (min-width: 640px) 46vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/45 via-transparent to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md ring-1 ring-white/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {f.duration}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg font-semibold text-[var(--ink)] sm:text-xl">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">{f.description}</p>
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
