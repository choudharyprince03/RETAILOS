'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteShell, { useRequest } from './SiteShell';
import StageExplorer from './StageExplorer';
import ProofStats from './ProofStats';
import SolutionFilms from './SolutionFilms';
import ScrollReveal from './ScrollReveal';
import { groupByKey, type GroupKey } from '@/data/capability-groups';

const STEPS = [
  {
    num: '01',
    title: 'Assess',
    dur: 'Indicative: 1–3 weeks',
    desc: 'Map the gaps and pick the one workflow worth proving first.',
    gets: ['Agreed problem statement and pilot scope', 'Baseline measures and success criteria', 'Data, access and business-rule readiness'],
  },
  {
    num: '02',
    title: 'Pilot',
    dur: 'Indicative: 4–8 weeks',
    desc: 'Run it on live SKUs against targets we agree up front.',
    gets: ['Working output using approved client data', 'Specialist-reviewed results against agreed measures', 'Evidence-based decision on scale-up'],
  },
  {
    num: '03',
    title: 'Scale',
    dur: 'Indicative: a quarter',
    desc: 'Roll out across categories, regions and stores.',
    gets: ['Phased rollout across agreed stores, categories or markets', 'Configured rules, quality controls and governance', 'Leadership reporting and handover plan'],
  },
  {
    num: '04',
    title: 'Run',
    dur: 'Ongoing',
    desc: 'Operate it together under agreed service levels, or hand it to your team.',
    gets: ['Agreed operating and support model', 'Ongoing processing, quality control and issue resolution', 'Continued MOAR support or transition to the client team'],
  },
] as const;

const PILOT_STEPS = [
  { wk: 'Indicative: weeks 1–2', title: 'Audit', desc: 'Map data gaps and lock the baseline metrics.' },
  { wk: 'Indicative: weeks 3–4', title: 'Calibrate', desc: 'Tune the AI to your brand and category rules.' },
  { wk: 'Indicative: weeks 5–6', title: 'Execute', desc: 'Run live workflows with MOAR specialists.' },
  { wk: 'Indicative: weeks 7–8', title: 'Readout', desc: 'Verify the return and plan the rollout.' },
] as const;

const TILES: { key: GroupKey; src: string; alt: string; pos: string; span: string }[] = [
  { key: 'store-space-planning', src: '/images/grocery-after.jpg', alt: 'A bright grocery store with full shelves and chilled cabinets', pos: '50% 60%', span: 'lg:col-span-7' },
  { key: 'location-intelligence', src: '/images/aerial-highway-site.jpg', alt: 'Aerial view of a retail site beside a motorway junction', pos: '60% 70%', span: 'lg:col-span-5' },
  { key: 'catalogue-intelligence', src: '/images/shirt-packshot.jpg', alt: 'Packshot of a sky blue Oxford shirt', pos: '50% 30%', span: 'lg:col-span-4' },
  { key: 'ai-product-imagery', src: '/images/shirt-model-outdoor.jpg', alt: 'Model wearing a sky blue Oxford shirt in a sunlit courtyard', pos: '35% 30%', span: 'lg:col-span-4' },
  { key: 'ai-assisted-selling', src: '/images/live-facebook.jpg', alt: 'An AI avatar presenting an Oxford shirt in a live video', pos: '28% 50%', span: 'lg:col-span-4' },
];

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

function Home() {
  const openRequest = useRequest();

  return (
    <div className="home">
      {/* 1. Hero: centered oversized headline, wide rounded photograph below */}
      <section aria-label="MOAR RetailOS" className="px-5 pb-16 pt-32 text-center sm:px-8 sm:pb-24 sm:pt-40">
        <div className="mx-auto max-w-[1000px]">
          <p className="hero-in a-eyebrow" style={{ ['--d' as string]: '0ms' }}>
            MOAR | Retail AI &amp; Automation
          </p>
          <h1
            className="hero-in a-display mt-5 text-[clamp(38px,7vw,80px)] text-balance"
            style={{ ['--d' as string]: '80ms' }}
          >
            Better <span className="text-[var(--a-blue)]">product information.</span> Better store decisions. More efficient content production.
          </h1>
          <p
            className="hero-in a-sub mx-auto mt-6 max-w-xl text-[19px] leading-snug tracking-[-0.01em] sm:text-[22px]"
            style={{ ['--d' as string]: '160ms' }}
          >
            Your systems stay. MOAR handles the implementation work.
          </p>
          <div
            className="hero-in mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
            style={{ ['--d' as string]: '240ms' }}
          >
            <Link href="/capabilities" className="a-btn a-btn-primary">
              Explore solutions <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
            <button type="button" onClick={() => openRequest(null, 'walkthrough')} className="a-btn a-btn-ghost">
              Request a walkthrough
            </button>
          </div>
          <ul
            className="hero-in a-sub mt-10 flex flex-col items-center justify-center gap-x-8 gap-y-2 text-[14px] sm:flex-row"
            style={{ ['--d' as string]: '320ms' }}
          >
            {[
              '4–8 week live pilots',
              'Existing systems staying in place',
              '25 capabilities across five retail solution areas',
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <ScrollReveal variant="zoom">
          <div className="relative mx-auto mt-14 aspect-[4/3] max-w-[1200px] overflow-hidden rounded-[28px] sm:mt-20 sm:aspect-[16/8] sm:rounded-[36px]">
            <Image
              src="/retail-hero.jpg"
              alt="A bright, modern clothing store with wooden shelving and glass frontage"
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* 2. How we work: four open columns, no boxes */}
      <section id="how-we-work" aria-label="How we work with you" className="bg-[var(--a-fill)] py-20 sm:py-32">
        <div className={wrap}>
          <ScrollReveal variant="up">
            <h2 className="a-h2 max-w-2xl">How we work with you</h2>
          </ScrollReveal>

          <ol className="mt-14 grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-0">
            {STEPS.map((st, i) => (
              <li key={st.num} className="a-rule lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
                <ScrollReveal delayMs={i * 90} variant="up">
                  <span className="block text-[56px] font-semibold leading-none tracking-[-0.04em] text-[var(--a-blue)]">
                    {st.num}
                  </span>
                  <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.025em]">{st.title}</h3>
                  <p className="a-sub mt-1 text-[14px]">{st.dur}</p>
                  <p className="mt-4 text-[17px] leading-snug tracking-[-0.01em]">{st.desc}</p>
                  <p className="a-sub mt-7 text-[12px] font-semibold uppercase tracking-[0.08em]">You get</p>
                  <ul className="a-sub a-rule mt-3 divide-y divide-[var(--a-rule)] border-t text-[14px] leading-snug">
                    {st.gets.map((g) => (
                      <li key={g} className="py-3">
                        {g}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Nine-stage lifecycle */}
      <section id="lifecycle" aria-label="Retail lifecycle" className="py-20 sm:py-32">
        <div className={wrap}>
          <ScrollReveal variant="up">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="a-h2">
                One platform across the <span className="text-[var(--a-blue)]">nine stages</span> of retail.
              </h2>
              <p className="a-sub mt-5 text-[19px] leading-snug tracking-[-0.01em] sm:text-[21px]">
                From finding a market to handling returns. Select a stage to see what we cover and which solutions apply.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={90} variant="up">
            <div className="home-flat mt-12 sm:mt-16">
              <StageExplorer />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Solution areas: large photographic panels with glass captions */}
      <section id="solutions" aria-label="Solution areas" className="pb-20 sm:pb-32">
        <div className={wrap}>
          <ScrollReveal variant="up">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="a-h2">
                Five solution areas, <span className="text-[var(--a-blue)]">one platform.</span>
              </h2>
              <p className="a-sub mt-5 text-[19px] leading-snug tracking-[-0.01em] sm:text-[21px]">
                Start with the bottleneck that costs you most.
              </p>
            </div>
          </ScrollReveal>
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-12">
            {TILES.map((t, i) => {
              const g = groupByKey(t.key);
              if (!g) return null;
              return (
                <li key={t.key} className={`${t.span} ${i === 4 ? 'sm:col-span-2' : ''}`}>
                  <ScrollReveal variant="up" delayMs={(i % 3) * 80} className="h-full">
                    <Link
                      href={`/capabilities#${g.key}`}
                      className="a-tile group relative block h-[420px] overflow-hidden rounded-[28px] sm:h-[480px] lg:h-[520px]"
                    >
                      <Image
                        src={t.src}
                        alt={t.alt}
                        fill
                        sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: t.pos }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent"
                      />
                      <div className="a-glass absolute inset-x-3 bottom-3 flex items-end justify-between gap-4 rounded-[20px] p-4 text-white sm:inset-x-4 sm:bottom-4 sm:p-5">
                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/80">{g.timeline}</p>
                          <h3 className="mt-1 text-[21px] font-semibold leading-tight tracking-[-0.02em] sm:text-[24px]">{g.title}</h3>
                          <p className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-white/85">{g.sentence}</p>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1d1d1f] transition-transform duration-300 group-hover:translate-x-0.5">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. Proof stats: dark, oversized numerals */}
      <section id="proof" aria-label="Track record" className="bg-[var(--a-dark)] py-20 text-white sm:py-32">
        <div className={wrap}>
          <ScrollReveal variant="up">
            <h2 className="a-h2 max-w-2xl">
              Measured results across <span className="text-[#6a97f0]">retail workflows.</span>
            </h2>
          </ScrollReveal>
          <div className="mt-14 sm:mt-20">
            <ProofStats flat />
          </div>
        </div>
      </section>

      {/* 6. Solution films */}
      <SolutionFilms />

      {/* 7. Pilot: centred close with the four weeks */}
      <section id="pilot" aria-label="Discuss a pilot" className="py-20 sm:py-32">
        <div className={wrap}>
          <ScrollReveal variant="up">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="a-h2">Validate on your SKUs in 4–8 weeks.</h2>
              <p className="a-sub mt-5 text-[19px] leading-snug tracking-[-0.01em] sm:text-[21px]">
                Test one workflow on live data against targets we agree first.
              </p>
              <button type="button" onClick={() => openRequest(null, 'pilot')} className="a-btn a-btn-primary mt-9">
                Discuss a pilot <ArrowRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          </ScrollReveal>

          <ol className="a-rule mx-auto mt-14 max-w-3xl border-t sm:mt-20">
            {PILOT_STEPS.map((s, i) => (
              <ScrollReveal key={s.title} delayMs={i * 70} variant="up">
                <li className="a-rule grid grid-cols-[44px_1fr] items-baseline gap-x-4 border-b py-6 sm:grid-cols-[56px_1fr_auto]">
                  <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-[var(--a-blue)]">0{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                    <p className="a-sub mt-1 text-[16px] leading-snug">{s.desc}</p>
                  </div>
                  <span className="a-sub col-start-2 mt-2 text-[14px] sm:col-start-3 sm:mt-0">{s.wk}</span>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

export default function RetailOsApp() {
  return (
    <SiteShell currentPath="/">
      <Home />
    </SiteShell>
  );
}
