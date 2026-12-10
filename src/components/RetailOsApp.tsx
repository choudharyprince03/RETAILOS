'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteShell, { useRequest } from './SiteShell';
import StageExplorer from './StageExplorer';
import ProofStats from './ProofStats';
import SolutionFilms from './SolutionFilms';
import LiquidHeading from './LiquidHeading';
import ScrollReveal from './ScrollReveal';
import { groupByKey, type GroupKey } from '@/data/capability-groups';
import { HeroDoodles, HowItWorksDoodles, LifecycleDoodles } from './HomeDoodles';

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

const wrap = 'mx-auto w-full max-w-[1200px] px-4 sm:px-8';
const h2 =
  'font-display text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[42px]';

function Home() {
  const openRequest = useRequest();

  return (
    <>
      {/* 1. Hero: choreographed entrance + floating shadow showcase */}
      <section
        aria-label="MOAR RetailOS"
        className="relative flex items-center overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32 lg:min-h-[92svh] lg:pb-28 lg:pt-36"
      >
        <HeroDoodles />

        {/* Subtle ambient light blooms on pure white canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full bg-[#1756d7]/[0.05] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#ffc502]/[0.07] blur-3xl"
        />

        <div className={`${wrap} relative z-10 grid grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-16`}>
          <div className="min-w-0 lg:col-span-6">
            <div className="hero-in" style={{ ['--d' as string]: '0ms' }}>
              <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#1756d7] sm:text-[13px]">
                MOAR | Retail AI &amp; Automation
              </p>
              <LiquidHeading className="font-display text-[30px] font-bold leading-[1.14] tracking-tight text-balance text-[var(--ink)] sm:text-[42px] sm:leading-[1.08] lg:text-[46px]">
                Better <span className="mark">product information.</span> Better store decisions. More efficient content production.
              </LiquidHeading>
            </div>

            <p
              className="hero-in mt-6 max-w-xl text-[15px] leading-relaxed text-pretty text-[var(--sub)] sm:mt-7 sm:text-lg sm:leading-relaxed"
              style={{ ['--d' as string]: '100ms' }}
            >
              Your systems stay. MOAR handles the implementation work.
            </p>

            <div
              className="hero-in mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
              style={{ ['--d' as string]: '180ms' }}
            >
              <Link href="/capabilities" className="btn-moar w-full justify-center sm:w-auto">
                <span>Explore solutions</span>
                <span className="btn-moar-disc">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => openRequest(null, 'walkthrough')}
                className="btn-secondary btn-press w-full justify-center sm:w-auto"
              >
                Request a walkthrough
              </button>
            </div>

            <div
              className="hero-in mt-10 border-t border-[var(--line)] pt-6 sm:mt-12 sm:pt-8"
              style={{ ['--d' as string]: '260ms' }}
            >
              <ul className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-medium text-[var(--sub)] sm:text-[12.5px]">
                {[
                  '4–8 week live pilots',
                  'Existing systems staying in place',
                  '25 capabilities across five retail solution areas',
                ].map((item) => (
                  <li
                    key={item}
                    className="pill-elevated inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--sub)] transition-transform duration-200 hover:-translate-y-0.5 sm:px-3 sm:py-1.5"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1756d7]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <ScrollReveal variant="zoom" parallaxY={-16}>
              <div className="card-elevated relative rounded-[24px] p-2 sm:rounded-[32px] sm:p-3.5">
                <div className="zoom-frame hero-photo relative overflow-hidden rounded-[18px] sm:rounded-[24px]">
                  <Image
                    src="/retail-hero.jpg"
                    alt="A bright, modern clothing store with wooden shelving and glass frontage"
                    width={1376}
                    height={768}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    loading="eager"
                    fetchPriority="high"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. How we work with you: 4-stage delivery model cards */}
      <section id="how-we-work" aria-label="How we work with you" className="relative overflow-hidden bg-[#1756d7]/[0.045] py-14 sm:py-22">
        <HowItWorksDoodles />
        <div className={`${wrap} relative z-10`}>
          <ScrollReveal variant="up">
            <h2 className={`${h2} max-w-2xl text-[var(--ink)]`}>
              How we work with you
            </h2>
          </ScrollReveal>

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {STEPS.map((st, i) => (
              <li key={st.num} className="h-full">
                <ScrollReveal delayMs={i * 90} variant="up" className="h-full">
                  <div className="card-elevated lift flex h-full flex-col rounded-3xl p-5 sm:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1756d7] font-mono text-xs font-bold text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.45)]">
                        {st.num}
                      </span>
                      <span className="pill-elevated rounded-full px-3.5 py-1 text-[11px] font-semibold text-[#1756d7]">
                        {st.dur}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[var(--ink)]">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--sub)] sm:min-h-[2.75rem] lg:min-h-[4.25rem]">
                      {st.desc}
                    </p>
                    <div className="surface-well mt-5 flex flex-1 flex-col rounded-2xl p-4 sm:p-4.5">
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                        You get
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--sub)]">
                        {st.gets.map((g) => (
                          <li key={g} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1756d7]" />
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Nine-stage lifecycle */}
      <section id="lifecycle" aria-label="Retail lifecycle" className="relative overflow-hidden py-14 sm:py-24">
        <LifecycleDoodles />
        <div className={`${wrap} relative z-10`}>
          <ScrollReveal variant="up">
            <div className="max-w-2xl">
              <h2 className={`${h2} text-[var(--ink)]`}>
                One platform across the <span className="mark">nine stages</span> of retail.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-pretty text-[var(--sub)] sm:mt-4 sm:text-lg">
                From finding a market to handling returns. Select a stage to see
                what we cover and which solutions apply.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={90} variant="up">
            <div className="mt-8 sm:mt-10">
              <StageExplorer />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Solution areas in pictures */}
      <section id="solutions" aria-label="Solution areas" className="relative py-6 sm:py-10">
        <div className={wrap}>
          <ScrollReveal variant="up">
            <div className="max-w-2xl">
              <h2 className={`${h2} text-[var(--ink)]`}>
                Five solution areas, <span className="mark">one platform.</span>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-pretty text-[var(--sub)] sm:mt-4 sm:text-lg">
                Start with the bottleneck that costs you most.
              </p>
            </div>
          </ScrollReveal>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
            {TILES.map((t, i) => {
              const g = groupByKey(t.key);
              if (!g) return null;
              return (
                <li key={t.key} className={`${t.span} ${i === 0 || i === 1 ? 'sm:col-span-1' : ''} ${i === 4 ? 'sm:col-span-2 lg:col-span-4' : ''}`}>
                  <ScrollReveal variant="up" delayMs={(i % 3) * 80} className="h-full">
                    <Link
                      href={`/capabilities#${g.key}`}
                      className="card-elevated zoom-frame group relative block h-[280px] overflow-hidden rounded-3xl sm:h-[320px] lg:h-[340px]"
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
                        className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/85 via-[#0B132B]/20 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ffc502]">
                            {g.timeline}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug sm:text-xl">
                            {g.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-white/85">
                            {g.sentence}
                          </p>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#1756d7] transition-transform duration-300 group-hover:translate-x-0.5">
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

      {/* 5. Proof stats: dimensional navy stage */}
      <section
        id="proof"
        aria-label="Track record"
        className="moar-hero-stage my-6 py-16 text-white sm:my-8 sm:py-22 lg:py-26"
      >
        <div className={wrap}>
          <ScrollReveal variant="up">
            <h2 className={`${h2} max-w-2xl text-white`}>
              Measured results across <span className="text-[#ffc502]">retail workflows.</span>
            </h2>
          </ScrollReveal>
          <div className="mt-8 sm:mt-12">
            <ProofStats dark />
          </div>
        </div>
      </section>

      {/* 6. Solution films */}
      <SolutionFilms />

      {/* 7. Pilot steps + CTA */}
      <section id="pilot" aria-label="Discuss a pilot" className="py-14 sm:py-20 lg:py-24">
        <div className={wrap}>
          <ScrollReveal variant="zoom">
            <div className="moar-cobalt-panel rounded-3xl p-6 text-white sm:rounded-[34px] sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-5">
                  <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
                    Validate on your SKUs in 4–8 weeks.
                  </h2>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/85 sm:mt-4 sm:text-base">
                    Test one workflow on live data against targets we agree first.
                  </p>
                  <button
                    type="button"
                    onClick={() => openRequest(null, 'pilot')}
                    className="btn-moar-gold mt-6 w-full justify-center sm:mt-8 sm:w-auto"
                  >
                    <span>Discuss a pilot</span>
                    <span className="btn-moar-gold-disc">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>

                <ol className="min-w-0 space-y-3 lg:col-span-7">
                  {PILOT_STEPS.map((s, i) => (
                    <ScrollReveal key={s.title} delayMs={i * 75} variant="right">
                      <li className="grid grid-cols-[36px_1fr] items-start gap-3.5 rounded-2xl bg-white/[0.12] p-4 shadow-[0_14px_32px_-10px_rgba(8,18,52,0.34)] backdrop-blur-xs transition-all duration-300 hover:translate-x-1.5 hover:bg-white/[0.18] sm:grid-cols-[40px_1fr_auto] sm:items-center sm:gap-4 sm:px-5 sm:py-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 font-mono text-xs font-bold text-[#ffc502]">
                          0{i + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-base font-semibold leading-snug sm:text-lg">
                              {s.title}
                            </h3>
                            <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-white/90 sm:hidden">
                              {s.wk}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-white/80 sm:mt-0.5">{s.desc}</p>
                        </div>
                        <span className="hidden rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold text-white/90 sm:inline-block">
                          {s.wk}
                        </span>
                      </li>
                    </ScrollReveal>
                  ))}
                </ol>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export default function RetailOsApp() {
  return (
    <SiteShell currentPath="/">
      <Home />
    </SiteShell>
  );
}
