'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Database,
  FileSpreadsheet,
  MapPin,
  Play,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  Layers,
} from 'lucide-react';
import SiteShell, { useRequest } from './SiteShell';
import ScrollReveal from './ScrollReveal';

/* ---------------------------------------------------------------- data */

const DEMO_ATTRIBUTES = [
  ['Category', 'Apparel › Shirts'],
  ['Fit', 'Relaxed'],
  ['Fabric', '55% linen · 45% cotton'],
  ['Colour', 'Sky blue'],
  ['Sleeve', 'Long, roll-up tab'],
  ['Care', 'Machine wash cold'],
] as const;

const STEPS = [
  {
    num: '01',
    title: 'Assess',
    dur: '1–3 weeks',
    desc: 'Map the gaps and pick the one workflow worth proving first.',
    gets: ['A ranked list of opportunities', 'Baseline metrics for the chosen workflow', 'A scoped pilot plan'],
  },
  {
    num: '02',
    title: 'Pilot',
    dur: '4–8 weeks',
    desc: 'Run it on live SKUs against targets we agree up front.',
    gets: ['Live results on your own data', 'A verified return readout', 'A go or no-go decision'],
  },
  {
    num: '03',
    title: 'Scale',
    dur: 'A quarter',
    desc: 'Roll out across categories, regions and stores.',
    gets: ['A phased rollout plan', 'Trained teams in each region', 'Reporting your leadership can read'],
  },
  {
    num: '04',
    title: 'Run',
    dur: 'Ongoing',
    desc: 'Operate it together under agreed service levels, or hand it to your team.',
    gets: ['Agreed service levels', 'Specialists working beside your team', 'A clear path to run it in-house'],
  },
] as const;

const SOURCES = [
  { label: 'ERP', icon: Database },
  { label: 'PIM', icon: Layers },
  { label: 'POS', icon: ShoppingCart },
  { label: 'Supplier files', icon: FileSpreadsheet },
] as const;

const OUTPUTS = [
  'Channel-ready catalogue',
  'Store planograms',
  'Ranked store sites',
  'Product imagery',
] as const;

const FAQS = [
  {
    q: 'How does a 4–8 week pilot work?',
    a: 'We pick one bottleneck, run it on a live SKU cohort and measure the lift against a target we agree before we start.',
  },
  {
    q: 'Do we need to replace our ERP or PIM?',
    a: 'No. RetailOS connects through lightweight feeds or flat files, so your current systems stay exactly as they are.',
  },
  {
    q: 'How is our data kept secure?',
    a: 'Each deployment runs in a private, tenant-isolated environment, and your data is never used to train models for other clients.',
  },
] as const;

/* ---------------------------------------------------------------- demo */

function CatalogueDemo() {
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const run = () => {
    window.clearInterval(timer.current);
    setShown(0);
    setRunning(true);
    timer.current = window.setInterval(() => {
      setShown((n) => {
        if (n + 1 >= DEMO_ATTRIBUTES.length) {
          window.clearInterval(timer.current);
          setRunning(false);
        }
        return n + 1;
      });
    }, 420);
  };

  const done = shown >= DEMO_ATTRIBUTES.length;

  return (
    <div className="card-elevated rounded-3xl p-5 sm:p-8">
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {/* Input */}
        <div className="surface-well rounded-2xl p-5">
          <div className="text-xs font-semibold text-[var(--mut)]">
            What the supplier sends
          </div>
          <div className="pill-elevated mt-3 rounded-xl p-4 font-mono text-[12px] leading-relaxed text-[var(--sub)]">
            SKU-48213
            <br />
            Mens shirt lt blue lnn mix
            <br />
            L/S rlxd, roll tab
            <br />
            wash cold
          </div>
          <p className="mt-3 text-xs text-[var(--mut)]">
            One row, four fields, no taxonomy.
          </p>
        </div>

        {/* Output */}
        <div className="surface-well rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--mut)]">
              What RetailOS returns
            </span>
            {done && (
              <span className="swap-stage rounded-full bg-emerald-500/14 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Ready to publish
              </span>
            )}
          </div>
          <ul className="mt-3 space-y-2" aria-live="polite">
            {DEMO_ATTRIBUTES.map(([k, v], i) => {
              const on = i < shown;
              return (
                <li
                  key={k}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[12px] transition-all duration-300 ${
                    on
                      ? 'row-elevated scale-100 opacity-100'
                      : 'scale-[0.985] bg-[var(--bg-elevated)] opacity-45'
                  }`}
                >
                  <span className="text-[var(--mut)]">{k}</span>
                  <span className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                    {on ? v : '—'}
                    {on && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--mut)]">
          Illustrative example. Real runs extract 20+ attributes per product.
        </p>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="btn-moar !h-11 !px-5 !text-[13px] disabled:opacity-60"
        >
          {done ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span>{done ? 'Run again' : running ? 'Enriching…' : 'Run the demo'}</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- page */

function SectionTitle({
  title,
  sub,
}: {
  title: string;
  sub?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-base text-[var(--sub)]">{sub}</p>}
    </div>
  );
}

function PulseLink() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 12"
      className="hidden h-3 w-12 self-center text-[var(--accent-cyan)] md:block"
    >
      <line
        x1="0"
        y1="6"
        x2="44"
        y2="6"
        stroke="currentColor"
        strokeWidth="2"
        className="pulse-line"
      />
      <path d="M40 2l6 4-6 4" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function HowItWorks() {
  const openRequest = useRequest();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
      {/* Intro + demo */}
      <section aria-label="Demo">
        <div className="max-w-2xl">
          <h1
            className="hero-in font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl"
            style={{ ['--d' as string]: '0ms' }}
          >
            From messy data to live results.
          </h1>
          <p
            className="hero-in mt-4 text-base text-[var(--sub)] sm:text-lg"
            style={{ ['--d' as string]: '80ms' }}
          >
            See one workflow run, then how an engagement unfolds.
          </p>
        </div>
        <ScrollReveal variant="zoom" delayMs={120}>
          <div className="mt-10 sm:mt-14">
            <CatalogueDemo />
          </div>
        </ScrollReveal>
      </section>

      {/* Engagement steps */}
      <section aria-label="Engagement steps" className="mt-20 sm:mt-32">
        <ScrollReveal>
          <SectionTitle title="How we work with you" />
        </ScrollReveal>
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((st, i) => (
            <li key={st.num} className="h-full">
              <ScrollReveal delayMs={i * 90} variant="up" className="h-full">
                <div className="card-elevated lift flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1756d7] font-mono text-xs font-bold text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.45)]">
                      {st.num}
                    </span>
                    <span className="pill-elevated rounded-full px-3 py-1 text-[11px] font-semibold text-[var(--mut)]">
                      {st.dur}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[var(--ink)]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--sub)]">{st.desc}</p>
                  <div className="surface-well mt-auto rounded-2xl p-4 mt-5">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                      You get
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--sub)]">
                      {st.gets.map((g) => (
                        <li key={g} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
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
      </section>

      {/* Existing systems */}
      <section aria-label="Connecting to existing systems" className="mt-20 sm:mt-32">
        <ScrollReveal>
          <SectionTitle
            title="It works with the systems you already have."
            sub="No replacement projects. We connect through lightweight feeds or flat files."
          />
        </ScrollReveal>

        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-[1fr_auto_auto_auto_1fr] md:gap-3">
          <ScrollReveal variant="left">
            <div className="grid h-full grid-cols-2 gap-3">
              {SOURCES.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="card-elevated lift flex items-center gap-2.5 rounded-2xl px-4 py-4 text-sm font-medium text-[var(--ink)]"
                >
                  <span className="surface-well flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--accent-cyan)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </div>
              ))}
            </div>
          </ScrollReveal>

          <PulseLink />

          <ScrollReveal variant="zoom" delayMs={100}>
            <div className="moar-hero-stage flex h-full flex-col items-center justify-center rounded-2xl px-8 py-6 text-center text-white">
              <span className="font-display text-lg font-semibold text-[#ffc502]">
                RetailOS
              </span>
              <span className="mt-1 text-xs text-white/75">
                Feeds · flat files
              </span>
            </div>
          </ScrollReveal>

          <PulseLink />

          <ScrollReveal variant="right" delayMs={180}>
            <ul className="grid h-full grid-cols-2 gap-3">
              {OUTPUTS.map((o) => (
                <li
                  key={o}
                  className="card-elevated lift flex items-center gap-2 rounded-2xl px-4 py-4 text-sm font-medium text-[var(--ink)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  {o}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-label="FAQ" className="mt-20 sm:mt-32">
        <ScrollReveal>
          <SectionTitle title="Common questions" />
        </ScrollReveal>
        <div className="mt-8 max-w-3xl space-y-3.5">
          {FAQS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <ScrollReveal key={item.q} delayMs={idx * 70}>
                <div className="card-elevated rounded-2xl px-5 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-[var(--ink)] sm:text-lg">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        open
                          ? 'bg-[#1756d7] text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.45)]'
                          : 'surface-well text-[var(--mut)]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                  <div className="accordion-grid" data-open={open}>
                    <div className="accordion-inner">
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--sub)] sm:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Hubs + CTA */}
      <section aria-label="Discuss a pilot" className="mt-20 sm:mt-32">
        <ScrollReveal>
          <p className="pill-elevated inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--sub)] sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
            Delivery hubs in Dallas, Bengaluru, Hyderabad, Chennai and Manila.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="zoom" delayMs={80}>
          <div className="moar-hero-stage mt-6 rounded-3xl p-8 text-white sm:p-14">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Prove it on your own SKUs in 4–8 weeks.
                </h2>
                <p className="mt-3 text-base text-white/75">
                  Tell us the bottleneck and we&rsquo;ll scope a pilot around it.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openRequest(null, 'pilot')}
                className="btn-moar-gold shrink-0"
              >
                <span>Discuss a pilot</span>
                <span className="btn-moar-gold-disc">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

export default function HowItWorksView() {
  return (
    <SiteShell currentPath="/how-it-works">
      <HowItWorks />
    </SiteShell>
  );
}
