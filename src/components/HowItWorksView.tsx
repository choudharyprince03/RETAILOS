'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  STAGES,
  StageKey,
  SOL,
  DOMAINS,
  BADGES,
  ENGAGEMENT_FLOW,
  ACTIVE_ENGAGEMENTS,
  PROOF_METRICS,
} from '@/data/retailos-data';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import CommandPalette, { PaletteAction } from './CommandPalette';
import EnquiryModal from './EnquiryModal';
import ScrollReveal from './ScrollReveal';
import {
  Minus,
  Plus,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Workflow,
  Globe2,
  Database,
  Cpu,
  Users,
} from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Who is MOAR RetailOS built for?',
    a: 'MOAR RetailOS serves enterprise and mid-market retailers, omnichannel brands, marketplaces, and multi-site consumer operators looking to modernize merchandising, catalog operations, space planning, pricing, and store execution without multi-year ERP rewrites.',
  },
  {
    q: 'Do you sell standalone SaaS software, or advisory + managed execution?',
    a: 'Both work together under one roof. MOAR combines productized AI accelerators and workflow engines with 200+ experienced retail operators across 5 global hubs—so you can run capabilities as self-serve tools, co-managed pilots, or fully managed run-states.',
  },
  {
    q: 'How does a 4–8 week scoped pilot work?',
    a: 'We start with a focused operator working session on one bottleneck (for example, 500 raw SKUs for Catalog AI, 20 store bays for Cluster Planograms, or 1 city expansion grid for Geo-Intelligence), establish baseline KPIs, and deliver measurable before/after results in 4–8 weeks.',
  },
  {
    q: 'How are enterprise data security, VPC isolation, and AI guardrails handled?',
    a: 'Client feeds, pricing tables, and imagery remain strictly isolated per tenant—never pooled to train shared external models. Workflows support VPC or client-cloud deployment with role-based access control and mandatory human-in-the-loop QA before publishing.',
  },
  {
    q: 'How do MOAR-built and Partner-powered (Propheus) capabilities integrate?',
    a: 'MOAR-built engines cover catalog, imagery, merchandising, space, supply chain, and store ops, while geospatial Digital Atlas capabilities are powered in partnership with Propheus—delivered through one unified MOAR advisory and data pipeline.',
  },
];

export default function HowItWorksView() {
  const router = useRouter();
  const [theme, setTheme] = useState<'slate' | 'daylight'>('daylight');
  const [hoveredStage, setHoveredStage] = useState<StageKey>('discover');
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Modals & Palette
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalCapId, setModalCapId] = useState<string | null>(null);
  const [modalReqType, setModalReqType] = useState<string>('general');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qTheme = params.get('theme') as 'slate' | 'daylight' | null;
    const saved = qTheme || (localStorage.getItem('moar_theme') as 'slate' | 'daylight' | null);
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'slate' ? 'daylight' : 'slate';
      localStorage.setItem('moar_theme', next);
      document.documentElement.setAttribute('data-theme', next);
      return next;
    });
  };

  const openRequest = (capId: string | null = null, type: string = 'general') => {
    setModalCapId(capId);
    setModalReqType(type);
    setModalOpen(true);
  };

  const activeStageObj = STAGES.find((st) => st.key === hoveredStage) || STAGES[0];
  const stageSolutions = SOL.filter((s) => s.stages.includes(activeStageObj.key));

  return (
    <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink)] transition-colors">
      <SiteHeader
        currentPath="/how-it-works"
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenConnect={openRequest}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onAction={(act) => {
          if (act.type === 'solution') {
            router.push(`/capabilities#${act.id}`);
          } else if (act.type === 'request') {
            openRequest(null, act.kind);
          } else if (act.type === 'theme') {
            toggleTheme();
          }
        }}
      />

      <EnquiryModal
        isOpen={modalOpen}
        capId={modalCapId}
        reqType={modalReqType}
        onClose={() => setModalOpen(false)}
      />

      <main className="relative z-10 pt-28 pb-24 sm:pt-32 sm:pb-32">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          {/* Page Intro Banner */}
          <ScrollReveal>
            <div className="border-b border-[var(--line-2)] pb-8">
              <span className="moar-kicker">Architecture</span>
              <h1 className="mt-3.5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[var(--ink)] sm:text-[44px]">
                How RetailOS Powers{' '}
                <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                  Enterprise Retail.
                </span>
              </h1>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--sub)] sm:text-base">
                Explore the four-phase engagement model, the nine connected value chain stages, our five follow-the-sun delivery hubs, and executive leadership answers.
              </p>
            </div>
          </ScrollReveal>

          {/* ================================================================
              SECTION 1: THE MOAR OPERATING MODEL (4 PHASES + BENCHMARK)
              ================================================================ */}
          <section id="operating-model" className="scroll-mt-36 py-16 sm:py-20">
            <ScrollReveal>
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-2)] pb-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="moar-kicker">Operating Model</span>
                  <h2 className="mt-2.5 font-display text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
                    Why Advisory + OS Beats{' '}
                    <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                      Standalone SaaS.
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-xs leading-relaxed text-[var(--sub)] sm:text-sm">
                  Software alone rarely changes retail P&amp;L. Every MOAR engagement pairs productized AI studios with experienced retail operators across four disciplined phases.
                </p>
              </div>
            </ScrollReveal>

            {/* 4-Pillar Architectural Deck */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ENGAGEMENT_FLOW.map((step, i) => {
                const accentBars = ['bg-[#1756d7]', 'bg-[#ffc502]', 'bg-[#1a2953]', 'bg-emerald-500'];
                return (
                  <ScrollReveal key={step.num} delayMs={i * 60}>
                    <div className="apple-glass relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-6">
                      <div className={`absolute inset-x-0 top-0 h-1.5 ${accentBars[i]}`} />
                      <div>
                        <div className="flex items-baseline justify-between">
                          <span className="font-display text-3xl font-bold tracking-tight text-[var(--accent-cyan)] opacity-85">
                            {step.num}
                          </span>
                          <span className="rounded-md bg-[var(--surface-1)] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[var(--sub)] border border-[var(--line)]">
                            {step.dur}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[var(--ink)]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--sub)]">
                          {step.desc}
                        </p>
                      </div>

                      <div className="ticket-perf mt-6 flex items-center justify-between pt-3.5 text-[11px] font-mono text-[var(--mut)]">
                        <span>PHASE {step.num}</span>
                        <span className="font-semibold text-[var(--ink)]">OPERATOR-LED</span>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Legacy Point SaaS vs MOAR Contrast Box */}
            <ScrollReveal>
              <div className="apple-glass mt-6 grid grid-cols-1 gap-4 rounded-[22px] p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                    EXECUTION BENCHMARK
                  </div>
                  <div className="mt-1 font-display text-base font-semibold text-[var(--ink)]">
                    Why retail teams switch to MOAR
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                  <div className="rounded-xl border border-rose-400/30 bg-rose-500/[0.04] px-4 py-3 text-xs">
                    <div className="font-semibold text-rose-600">Legacy Point SaaS</div>
                    <div className="mt-1 text-[var(--sub)]">
                      9–18 month ERP integration, DIY prompts, low store &amp; merchant adoption.
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#1756d7]/30 bg-[#1756d7]/[0.06] px-4 py-3 text-xs">
                    <div className="font-semibold text-[var(--accent-cyan)]">MOAR RetailOS + Operators</div>
                    <div className="mt-1 text-[var(--ink)]">
                      4–8 week scoped pilot on live SKUs, 200+ specialists in the loop, P&amp;L-backed rollout.
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* ================================================================
              SECTION 2: 9-STAGE CONNECTED VALUE CHAIN
              ================================================================ */}
          <section id="value-chain" className="scroll-mt-36 py-16 sm:py-20 border-t border-[var(--line-2)]">
            <ScrollReveal>
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-2)] pb-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="moar-kicker">Value Chain</span>
                  <h2 className="mt-2.5 font-display text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
                    Nine Connected Stages.{' '}
                    <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                      Zero Silos.
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-xs leading-relaxed text-[var(--sub)] sm:text-sm">
                  Select any station along the retail lifecycle track to inspect the executive question it answers and jump directly to its matching catalog modules.
                </p>
              </div>
            </ScrollReveal>

            {/* Connected 9-Station Metro Rail */}
            <div
              role="tablist"
              aria-label="Retail value chain stages"
              className="relative mt-8 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-8 left-8 hidden h-[2px] bg-[var(--line-2)] lg:block"
              />

              {STAGES.map((st) => {
                const isOn = hoveredStage === st.key;
                const count = SOL.filter((s) => s.stages.includes(st.key)).length;
                return (
                  <button
                    key={st.key}
                    role="tab"
                    aria-selected={isOn}
                    onMouseEnter={() => setHoveredStage(st.key)}
                    onFocus={() => setHoveredStage(st.key)}
                    onClick={() => setHoveredStage(st.key)}
                    className={`group relative z-10 flex flex-col items-center rounded-2xl border p-2.5 text-center transition-all ${
                      isOn
                        ? 'border-[#1756d7] bg-[#1a2953] text-white shadow-lg -translate-y-0.5'
                        : 'border-[var(--line)] bg-[var(--glass-card)] text-[var(--ink)] hover:border-[#1756d7]/40'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-bold transition ${
                        isOn
                          ? 'bg-[#ffc502] text-[#121B36]'
                          : 'bg-[var(--surface-1)] text-[var(--sub)] group-hover:text-[#1756d7]'
                      }`}
                    >
                      {st.num}
                    </span>
                    <span className="mt-2 font-display text-xs font-semibold">
                      {st.label}
                    </span>
                    <span
                      className={`mt-1 text-[10px] ${
                        isOn ? 'text-white/75' : 'text-[var(--mut)]'
                      }`}
                    >
                      {count} {count === 1 ? 'module' : 'modules'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Two-Tone Stage Card: Left Executive Question | Right Capability Preview (Constant Fixed Height) */}
            <div className="apple-glass mt-6 overflow-hidden rounded-[28px]">
              <div className="grid grid-cols-1 lg:h-[440px] lg:grid-cols-12">
                {/* Left 5 Cols: Deep Navy Briefing Panel */}
                <div className="moar-navy-stage flex h-full flex-col justify-between p-6 text-white sm:p-9 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#ffc502] px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#121B36]">
                        Stage {activeStageObj.num} · {activeStageObj.label}
                      </span>
                      <span className="font-mono text-xs text-white/70">
                        {stageSolutions.length} MODULES
                      </span>
                    </div>

                    <div className="mt-6 flex min-h-[108px] items-center">
                      <h3 className="serif-italic line-clamp-3 text-2xl leading-snug text-white sm:text-[28px]">
                        &ldquo;{activeStageObj.operatorQuestion}&rdquo;
                      </h3>
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/78">
                      {activeStageObj.context}
                    </p>
                  </div>

                  {/* PRESERVED STAGE FILTERING LINK TO /capabilities */}
                  <div className="mt-6 border-t border-white/12 pt-4">
                    <Link
                      href={`/capabilities?stage=${activeStageObj.key}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#ffc502] transition hover:translate-x-1"
                    >
                      <span>
                        Filter capability catalog by Stage {activeStageObj.num} ({activeStageObj.label})
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right 7 Cols: Stage Solutions Grid */}
                <div className="bg-[var(--glass-card)] flex h-full flex-col justify-center overflow-y-auto p-5 sm:p-7 lg:col-span-7">
                  <div className="my-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {stageSolutions.slice(0, 6).map((s) => (
                      <Link
                        key={s.id}
                        href={`/capabilities#${s.id}`}
                        className="group rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)]/65 p-3.5 transition-all hover:border-[#1756d7]/45 hover:bg-[var(--bg-elevated)] hover:shadow-md"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-display text-xs font-bold text-[var(--ink)]">
                            {s.name}
                          </span>
                          <span className={`bdg shrink-0 ${s.badge}`}>
                            {BADGES[s.badge]}
                          </span>
                        </div>
                        <p className="mt-1.5 line-clamp-1 text-xs leading-relaxed text-[var(--sub)]">
                          {s.head} — {s.capability}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between text-[11px]">
                          <span className="font-mono text-[10px] text-[var(--mut)]">
                            {DOMAINS[s.domain]}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cyan)]">
                            <span>Open in Catalog</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 3: PROVEN GLOBAL SCALE & CONSTELLATION
              ================================================================ */}
          <section id="global-scale" className="scroll-mt-36 py-16 sm:py-20 border-t border-[var(--line-2)]">
            <div className="moar-navy-stage relative overflow-hidden rounded-[28px] border border-white/10 py-16 text-white shadow-2xl sm:rounded-[36px] sm:py-20">
              <div className="relative z-10 px-4 sm:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                  {/* Left 5 Cols: 5-Hub Follow-The-Sun Constellation */}
                  <div className="lg:col-span-5">
                    <ScrollReveal>
                      <span className="moar-kicker-light">Global Scale</span>
                      <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-[40px]">
                        Engineered &amp; Operated Across{' '}
                        <span className="serif-italic font-normal text-[#ffc502]">
                          Five Global Hubs.
                        </span>
                      </h2>
                      <p className="mt-3.5 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                        200+ retail planners, data scientists, and catalog specialists operating follow-the-sun execution across North America, India, and Southeast Asia.
                      </p>

                      {/* SVG Flight Arc Constellation */}
                      <div className="mt-6 rounded-2xl border border-white/14 bg-[#0D1736]/75 p-4 backdrop-blur-md">
                        <div className="flex items-center justify-between text-[10.5px] font-mono text-white/60">
                          <span>FOLLOW-THE-SUN OPERATOR NETWORK</span>
                          <span className="text-[#ffc502]">● 24/7 ACTIVE</span>
                        </div>
                        <svg viewBox="0 0 380 120" fill="none" className="mt-2 h-28 w-full">
                          <line x1="10" y1="35" x2="370" y2="35" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                          <line x1="10" y1="75" x2="370" y2="75" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                          <path d="M 48 48 Q 135 8 212 62" stroke="#ffc502" strokeWidth="1.5" strokeDasharray="4 3" />
                          <path d="M 212 62 Q 230 42 246 54" stroke="#6EA1FF" strokeWidth="1.5" />
                          <path d="M 212 62 Q 235 82 256 76" stroke="#6EA1FF" strokeWidth="1.5" />
                          <path d="M 246 54 Q 295 36 334 64" stroke="#ffc502" strokeWidth="1.5" strokeDasharray="4 3" />
                          {[
                            { x: 48, y: 48, code: 'DAL', sub: 'Dallas' },
                            { x: 212, y: 62, code: 'BLR', sub: 'Bengaluru' },
                            { x: 246, y: 48, code: 'HYD', sub: 'Hyderabad' },
                            { x: 256, y: 78, code: 'MAA', sub: 'Chennai' },
                            { x: 334, y: 64, code: 'MNL', sub: 'Manila' },
                          ].map((hub) => (
                            <g key={hub.code}>
                              <circle cx={hub.x} cy={hub.y} r="8" fill="rgba(255,197,2,0.2)" />
                              <circle cx={hub.x} cy={hub.y} r="3.5" fill="#ffc502" />
                              <text x={hub.x} y={hub.y + 19} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                                {hub.code}
                              </text>
                            </g>
                          ))}
                        </svg>
                      </div>

                      {/* Active Mandates */}
                      <div className="mt-4 space-y-2">
                        {ACTIVE_ENGAGEMENTS.map((eng) => (
                          <div
                            key={eng.title}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/6 px-3.5 py-2.5 text-xs"
                          >
                            <span className="font-medium text-white">{eng.title}</span>
                            <span className="shrink-0 font-mono text-[10.5px] text-[#ffc502]">{eng.subtitle}</span>
                          </div>
                        ))}
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Right 7 Cols: Telemetry Ledger */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                    <div className="sm:col-span-2">
                      <ScrollReveal>
                        <div className="rounded-[24px] bg-[var(--glass-card)] p-6 text-[var(--ink)] shadow-xl sm:p-7 border border-white/10">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                              CATALOG &amp; MARKETPLACE THROUGHPUT
                            </span>
                            <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                              Production Verified
                            </span>
                          </div>

                          <div className="mt-4 grid grid-cols-2 gap-4 border-b border-[var(--line-2)] pb-5">
                            <div>
                              <div className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
                                8M+
                              </div>
                              <div className="mt-1 text-xs font-medium text-[var(--sub)] sm:text-sm">
                                SKUs enriched &amp; governed
                              </div>
                            </div>
                            <div className="border-l border-[var(--line-2)] pl-4 sm:pl-6">
                              <div className="font-display text-3xl font-bold tracking-tight text-[var(--accent-cyan)] sm:text-5xl">
                                2M+
                              </div>
                              <div className="mt-1 text-xs font-medium text-[var(--sub)] sm:text-sm">
                                Live marketplace listings
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium text-[var(--sub)]">
                            {[
                              'Fashion & Apparel',
                              'Automotive Aftermarket',
                              'Luxury & Department',
                              'QSR & Convenience',
                              'Beauty & Personal Care',
                            ].map((cat) => (
                              <span key={cat} className="rounded-full bg-[var(--surface-1)] px-2.5 py-1 text-[var(--ink)]">
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </ScrollReveal>
                    </div>

                    {/* 4 Telemetry Tiles */}
                    {[
                      { val: '40+', lbl: 'Enterprise & mid-market retailers supported', tag: 'PORTFOLIO', bar: 'bg-[#1756d7]' },
                      { val: '3,500+', lbl: 'Physical stores enabled with planograms & ops', tag: 'STORE NETWORK', bar: 'bg-[#ffc502]' },
                      { val: '12', lbl: 'Countries served across N. America, Europe & APAC', tag: 'GEOGRAPHIES', bar: 'bg-emerald-500' },
                      { val: '60+', lbl: 'End-to-end digital retail catalogs architected', tag: 'DIGITAL BUILDS', bar: 'bg-[#1a2953]' },
                    ].map((tile, idx) => (
                      <ScrollReveal key={tile.lbl} delayMs={idx * 55}>
                        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-[var(--glass-card)] p-5 text-[var(--ink)] shadow-xl sm:p-6 border border-white/10">
                          <div className={`absolute inset-x-0 top-0 h-1.5 ${tile.bar}`} />
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--mut)]">
                              {tile.tag}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1756d7]" />
                          </div>
                          <div className="my-3 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-[40px]">
                            {tile.val}
                          </div>
                          <div className="text-xs leading-snug font-medium text-[var(--sub)] sm:text-[13px]">
                            {tile.lbl}
                          </div>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 4: EXECUTIVE BRIEFING Q&A
              ================================================================ */}
          <section id="faq" className="scroll-mt-36 py-16 sm:py-20 border-t border-[var(--line-2)]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ScrollReveal>
                  <span className="moar-kicker">Executive Q&amp;A</span>
                  <h2 className="mt-2.5 font-display text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
                    Direct Answers for{' '}
                    <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                      Retail Leaders.
                    </span>
                  </h2>
                  <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-[var(--sub)]">
                    Everything chief merchants, digital VPs, and retail CIOs ask before scoping a 4–8 week MOAR RetailOS pilot.
                  </p>
                  <button
                    type="button"
                    onClick={() => openRequest(null, 'general')}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--line-2)] bg-[var(--glass-card)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] shadow-xs transition hover:border-[#1756d7]/40 hover:text-[var(--accent-cyan)]"
                  >
                    <span>Ask our operator team directly</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </ScrollReveal>
              </div>

              <div className="space-y-3 lg:col-span-7">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className={`overflow-hidden rounded-[20px] border transition-all ${
                        isOpen
                          ? 'border-[#1756d7]/45 bg-[var(--glass-card)] shadow-md'
                          : 'border-[var(--line-2)] bg-[var(--glass-card)]/70 hover:border-[#1756d7]/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                              isOpen
                                ? 'bg-[#ffc502] text-[#121B36]'
                                : 'bg-[var(--surface-1)] text-[var(--mut)]'
                            }`}
                          >
                            Q.0{idx + 1}
                          </span>
                          <span className="font-display text-sm font-semibold text-[var(--ink)] sm:text-base">
                            {item.q}
                          </span>
                        </div>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--surface-1)] text-[var(--sub)]">
                          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="stage-content-transition border-t border-[var(--line)] px-5 pt-3.5 pb-5 pl-14 text-sm leading-relaxed text-[var(--sub)]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Bottom Action Strip */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-6 sm:flex-row">
            <div>
              <div className="font-display text-base font-semibold text-[var(--ink)]">
                Ready to review the capability catalog?
              </div>
              <div className="text-xs text-[var(--sub)]">
                Explore all 26 productized modules with live search and outcome filters.
              </div>
            </div>
            <Link href="/capabilities" className="btn-moar shrink-0">
              <span>Browse All 26 Capabilities</span>
              <span className="btn-moar-disc">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter onOpenConnect={openRequest} />
    </div>
  );
}
