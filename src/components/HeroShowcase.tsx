'use client';

import React, { useState, useEffect } from 'react';
import { StageKey } from '@/data/retailos-data';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  MapPin,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface HeroShowcaseProps {
  onSelectSolution: (id: string) => void;
  onSelectStage: (stage: StageKey) => void;
  onScrollTo: (id: string) => void;
  onOpenRequest: (capId: string | null, type: string) => void;
}

const WORKBENCH_LENSES = [
  {
    id: 'catalog_ai',
    code: '01',
    shortLabel: 'Imagery',
    title: 'AI Product Imagery Studio',
    stage: 'Stage 05 · Catalog & Content',
    status: 'Available Now',
    kpiPrimary: '~90%',
    kpiPrimaryLabel: 'Lower content cost',
    kpiSecondary: '48 hrs',
    kpiSecondaryLabel: 'Batch turnaround',
  },
  {
    id: 'ai_catalog_intel',
    code: '02',
    shortLabel: 'Catalog',
    title: 'AI Catalog Intelligence',
    stage: 'Stage 05 & 06 · Catalog & Marketplace',
    status: 'Available Now',
    kpiPrimary: '98.4%',
    kpiPrimaryLabel: 'Attribute fill rate',
    kpiSecondary: '10×',
    kpiSecondaryLabel: 'Faster SKU onboarding',
  },
  {
    id: 'space_planning',
    code: '03',
    shortLabel: 'Planogram',
    title: 'Cluster Space & Planograms',
    stage: 'Stage 02 & 04 · Plan & Merchandise',
    status: 'Client Pilot',
    kpiPrimary: '+11.4%',
    kpiPrimaryLabel: 'Sales per linear ft',
    kpiSecondary: '-35%',
    kpiSecondaryLabel: 'Shelf stockouts',
  },
  {
    id: 'geo_intel',
    code: '04',
    shortLabel: 'Geo-Atlas',
    title: 'Geo-Intelligence · Propheus',
    stage: 'Stage 01 · Market Discovery',
    status: 'Powered by Propheus',
    kpiPrimary: '94 / 100',
    kpiPrimaryLabel: 'Catchment confidence',
    kpiSecondary: '+22%',
    kpiSecondaryLabel: 'New-store hit rate',
  },
] as const;

const HERO_LEDGER = [
  { value: '40+', label: 'Enterprise & mid-market retailers' },
  { value: '8M+', label: 'SKUs enriched & governed' },
  { value: '3,500+', label: 'Physical stores enabled' },
  { value: '5 Hubs', label: 'Bengaluru · Dallas · Hyderabad · Chennai · Manila' },
];

export default function HeroShowcase({
  onSelectSolution,
  onScrollTo,
  onOpenRequest,
}: HeroShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WORKBENCH_LENSES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeLens = WORKBENCH_LENSES[activeIdx];

  return (
    <section
      aria-label="MOAR RetailOS Hero"
      className="relative px-2.5 pt-2.5 sm:px-5 sm:pt-4"
    >
      {/* Inset Rounded Architectural Pavilion */}
      <div className="moar-hero-stage relative mx-auto max-w-[1380px] overflow-hidden rounded-[26px] border border-white/10 text-white shadow-2xl sm:rounded-[36px]">
        {/* Architectural Coordinate Crosshairs (+) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-25"
        >
          <span className="absolute top-24 left-10 font-mono text-xs text-white/60">+</span>
          <span className="absolute top-24 right-12 font-mono text-xs text-[#ffc502]">+</span>
          <span className="absolute bottom-24 left-10 font-mono text-xs text-white/60">+</span>
          <span className="absolute bottom-24 right-12 font-mono text-xs text-white/60">+</span>
          {/* Subtle architectural meridian ring */}
          <svg
            viewBox="0 0 800 600"
            fill="none"
            className="absolute -top-24 -right-28 h-[560px] w-[720px] opacity-35"
          >
            <circle
              cx="520"
              cy="260"
              r="210"
              stroke="rgba(255,255,255,0.16)"
              strokeDasharray="4 6"
            />
            <circle
              cx="520"
              cy="260"
              r="310"
              stroke="rgba(255,197,2,0.22)"
              strokeDasharray="2 8"
            />
            <line
              x1="210"
              y1="260"
              x2="800"
              y2="260"
              stroke="rgba(255,255,255,0.08)"
            />
            <line
              x1="520"
              y1="0"
              x2="520"
              y2="560"
              stroke="rgba(255,255,255,0.08)"
            />
          </svg>
        </div>

        {/* Main 12-Column Split Stage */}
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 pt-22 pb-10 sm:px-8 sm:pt-28 sm:pb-14 lg:pt-32">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Editorial Positioning & Actions */}
            <div className="lg:col-span-6">
              <div className="hero-in" style={{ ['--d' as string]: '20ms' }}>
                <span className="moar-kicker-light">
                  MOAR Advisory · Retail Operating System
                </span>
              </div>

              <h1
                className="hero-in mt-5 font-display text-[32px] font-semibold leading-[1.09] tracking-[-0.03em] text-white sm:text-[48px] lg:text-[56px]"
                style={{ ['--d' as string]: '80ms' }}
              >
                Operating Infrastructure for{' '}
                <span className="serif-italic font-normal text-[#ffc502]">
                  Modern Retail
                </span>{' '}
                Execution.
              </h1>

              <p
                className="hero-in mt-5 max-w-[540px] text-[14.5px] leading-relaxed text-white/80 sm:text-[16.5px]"
                style={{ ['--d' as string]: '140ms' }}
              >
                Unify imagery, catalog intelligence, and space planning with 200+ specialized retail operators.
              </p>

              {/* Signature MOAR Kinetic Buttons */}
              <div
                className="hero-in mt-7 flex flex-wrap items-center gap-3.5"
                style={{ ['--d' as string]: '200ms' }}
              >
                <button
                  onClick={() => onOpenRequest(null, 'workshop')}
                  className="btn-moar-gold w-full sm:w-auto"
                >
                  <span>Scope a 4–8 Week Pilot</span>
                  <span className="btn-moar-gold-disc">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                <a
                  href="/capabilities"
                  className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/22 bg-white/8 px-5 text-[13.5px] font-medium text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/14 sm:w-auto"
                >
                  <span>Explore 26 Capabilities</span>
                  <ArrowUpRight className="h-4 w-4 text-[#ffc502]" />
                </a>
              </div>

              {/* Operator Governance Micro-Strip */}
              <div
                className="hero-in mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/75"
                style={{ ['--d' as string]: '250ms' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#ffc502]" />
                  VPC &amp; Tenant-Isolated AI
                </span>
                <button
                  type="button"
                  onClick={() => onScrollTo('value-chain-dial')}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#ffc502]"
                >
                  <Layers className="h-3.5 w-3.5 text-[#7aa7ff]" />
                  <span>9 Value-Chain Stages</span>
                </button>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  MOAR + Propheus Spatial Core
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN: Live Interactive RetailOS Workbench Deck */}
            <div
              className="hero-in lg:col-span-6"
              style={{ ['--d' as string]: '180ms' }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="rounded-[24px] border border-white/16 bg-white/8 p-2.5 shadow-2xl backdrop-blur-xl sm:rounded-[28px] sm:p-3.5">
                {/* Top Lens Switcher Rail */}
                <div
                  role="tablist"
                  aria-label="RetailOS Flagship Workbench Lenses"
                  className="grid grid-cols-4 gap-1 rounded-2xl bg-[#0C1530]/75 p-1"
                >
                  {WORKBENCH_LENSES.map((lens, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={lens.id}
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setActiveIdx(idx);
                          setPaused(true);
                        }}
                        className={`flex flex-col items-start rounded-xl px-2.5 py-2 text-left transition sm:flex-row sm:items-center sm:gap-1.5 sm:px-3 ${
                          active
                            ? 'bg-[#1756d7] text-white shadow-md'
                            : 'text-white/65 hover:bg-white/6 hover:text-white'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] font-semibold ${
                            active ? 'text-[#ffc502]' : 'text-white/45'
                          }`}
                        >
                          {lens.code}
                        </span>
                        <span className="truncate text-[11px] font-medium sm:text-xs">
                          {lens.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Tactile High-Contrast Inner OS Card */}
                <div
                  key={activeLens.id}
                  className="stage-content-transition mt-2.5 rounded-[18px] bg-[var(--glass-card)] p-4 text-[var(--ink)] shadow-lg sm:rounded-[22px] sm:p-5"
                >
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                    <div>
                      <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                        {activeLens.stage}
                      </div>
                      <div className="mt-0.5 font-display text-base font-semibold text-[var(--ink)] sm:text-lg">
                        {activeLens.title}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1756d7]/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-cyan)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {activeLens.status}
                    </span>
                  </div>

                  {/* BESPOKE ARTIFACT 01: AI PRODUCT IMAGERY TRIPTYCH */}
                  {activeIdx === 0 && (
                    <div className="mt-3.5 grid grid-cols-12 items-center gap-2.5">
                      {/* Raw Cutout Frame */}
                      <div className="glass-well relative col-span-5 rounded-xl border-dashed p-3">
                        <div className="flex items-center justify-between text-[10px] font-mono text-[var(--mut)]">
                          <span>IN · RAW</span>
                          <span>1:1 PNG</span>
                        </div>
                        <div className="my-2.5 flex h-24 items-center justify-center rounded-lg bg-[var(--bg-elevated)] border border-[var(--line)]">
                          {/* Minimal Apparel Silhouette */}
                          <svg
                            viewBox="0 0 64 64"
                            className="h-14 w-14 text-[var(--mut)]"
                            fill="none"
                          >
                            <path
                              d="M22 12L32 17L42 12L54 20L49 30L43 27V52H21V27L15 30L10 20L22 12Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeDasharray="3 3"
                            />
                          </svg>
                        </div>
                        <div className="text-[10.5px] text-[var(--sub)]">
                          1 supplier flat-lay
                        </div>
                      </div>

                      {/* AI Transform Badge */}
                      <div className="col-span-2 flex flex-col items-center justify-center gap-1">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffc502] text-[#121B36] shadow-sm">
                          <Sparkles className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-mono text-[9.5px] font-semibold text-[var(--mut)]">
                          48 HRS
                        </span>
                      </div>

                      {/* Studio Multi-Channel Outputs */}
                      <div className="col-span-5 space-y-2">
                        <div className="rounded-xl border border-[#1756d7]/25 bg-[#1756d7]/8 p-2.5">
                          <div className="flex items-center justify-between text-[10px] font-semibold text-[var(--accent-cyan)]">
                            <span>4:5 ON-MODEL</span>
                            <span>QA 96%</span>
                          </div>
                          <div className="mt-1 text-xs font-semibold text-[var(--ink)]">
                            Editorial Campaign
                          </div>
                          <div className="mt-0.5 text-[10.5px] text-[var(--sub)]">
                            Lighting + drape locked
                          </div>
                        </div>
                        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-2.5">
                          <div className="flex items-center justify-between text-[10px] font-semibold text-emerald-600">
                            <span>9:16 + 1:1 PACK</span>
                            <span>SEO READY</span>
                          </div>
                          <div className="mt-1 text-xs font-semibold text-[var(--ink)]">
                            6 Channel Crops + Copy
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BESPOKE ARTIFACT 02: AI CATALOG SPEC TICKET */}
                  {activeIdx === 1 && (
                    <div className="mt-3.5 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5">
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-[var(--mut)]">
                        <span>SKU #MR-409 · LINEN OVERSHIRT</span>
                        <span className="font-semibold text-emerald-600">
                          38 / 38 ATTRIBUTES
                        </span>
                      </div>
                      <div className="mt-2.5 space-y-2">
                        {[
                          ['Collar & Fit', 'Mandarin Collar · Tailored Fit', '99%'],
                          ['Composition', '55% European Linen / 45% Cotton', '98%'],
                          ['Channel Schema', 'Amazon · Shopify · Myntra · Ajio', '100%'],
                        ].map(([k, v, pct]) => (
                          <div
                            key={k}
                            className="flex items-center justify-between gap-2 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs border border-[var(--line)]"
                          >
                            <span className="text-[var(--mut)]">{k}</span>
                            <span className="truncate font-medium text-[var(--ink)]">
                              {v}
                            </span>
                            <span className="rounded bg-[#1756d7]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-cyan)]">
                              {pct}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* BESPOKE ARTIFACT 03: STORE-CLUSTER PLANOGRAM BAY */}
                  {activeIdx === 2 && (
                    <div className="mt-3.5 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5">
                      <div className="mb-2 flex items-center justify-between text-[10.5px] font-mono text-[var(--mut)]">
                        <span>BAY #A4 · URBAN AFFLUENT CLUSTER</span>
                        <span className="font-semibold text-emerald-600">
                          94% COMPLIANCE
                        </span>
                      </div>
                      <div className="space-y-2">
                        {/* Shelf 1: Eye Level */}
                        <div className="rounded-lg bg-[var(--bg-elevated)] p-2 border border-[var(--line)]">
                          <div className="flex items-center justify-between text-[10px] font-mono text-[var(--mut)]">
                            <span>EYE LVL</span>
                            <span className="text-[var(--accent-cyan)] font-semibold">
                              +18% GMROS · 6 FACINGS
                            </span>
                          </div>
                          <div className="mt-1.5 grid grid-cols-6 gap-1">
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                              <div
                                key={n}
                                className="h-4 rounded-xs bg-[#1756d7]"
                              />
                            ))}
                          </div>
                        </div>
                        {/* Shelf 2: Touch Level */}
                        <div className="rounded-lg bg-[var(--bg-elevated)] p-2 border border-[var(--line)]">
                          <div className="flex items-center justify-between text-[10px] font-mono text-[var(--mut)]">
                            <span>TOUCH LVL</span>
                            <span className="text-amber-600 font-semibold">
                              REGIMEN CROSS-SELL · 5 FACINGS
                            </span>
                          </div>
                          <div className="mt-1.5 grid grid-cols-5 gap-1">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <div
                                key={n}
                                className="h-4 rounded-xs bg-[#ffc502]"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BESPOKE ARTIFACT 04: GEO-INTELLIGENCE RADAR */}
                  {activeIdx === 3 && (
                    <div className="mt-3.5 grid grid-cols-12 items-center gap-3 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5">
                      <div className="col-span-5 flex items-center justify-center">
                        <svg viewBox="0 0 120 120" className="h-28 w-28">
                          <circle
                            cx="60"
                            cy="60"
                            r="52"
                            fill="rgba(23,86,215,0.06)"
                            stroke="rgba(23,86,215,0.22)"
                            strokeDasharray="3 3"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="34"
                            fill="rgba(23,86,215,0.1)"
                            stroke="rgba(23,86,215,0.35)"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="16"
                            fill="rgba(255,197,2,0.28)"
                            stroke="#ffc502"
                            strokeWidth="1.5"
                          />
                          <circle cx="60" cy="60" r="5" fill="#1756d7" />
                          <circle cx="84" cy="38" r="4" fill="#10b981" />
                          <circle cx="36" cy="78" r="3.5" fill="#f59e0b" />
                        </svg>
                      </div>
                      <div className="col-span-7 space-y-1.5">
                        <div className="inline-flex items-center gap-1 rounded bg-[#ffc502]/20 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                          PRIME CATCHMENT · 3KM RING
                        </div>
                        <div className="font-display text-sm font-semibold text-[var(--ink)]">
                          Indiranagar High-Street
                        </div>
                        <div className="text-xs text-[var(--sub)]">
                          Affluence Top 4% · 18-Mo Payback
                        </div>
                        <div className="pt-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Low cannibalization (3.1%)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Ticket Perforation Bottom KPI & Launch Action */}
                  <div className="ticket-perf mt-4 flex flex-wrap items-center justify-between gap-3 pt-3.5">
                    <div className="flex items-center gap-5">
                      <div>
                        <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                          {activeLens.kpiPrimary}
                        </div>
                        <div className="text-[11px] text-[var(--mut)]">
                          {activeLens.kpiPrimaryLabel}
                        </div>
                      </div>
                      <div className="h-7 w-px bg-[var(--line-2)]" />
                      <div>
                        <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                          {activeLens.kpiSecondary}
                        </div>
                        <div className="text-[11px] text-[var(--mut)]">
                          {activeLens.kpiSecondaryLabel}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectSolution(activeLens.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1a2953] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#1756d7]"
                    >
                      <span>Open Studio</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#ffc502]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Docked Architectural Hero Ledger Strip */}
        <div className="relative z-10 border-t border-white/12 bg-[#0D1632]/55 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1240px] grid-cols-2 divide-white/10 px-4 sm:px-8 lg:grid-cols-4 lg:divide-x">
            {HERO_LEDGER.map((item, i) => (
              <div
                key={item.label}
                className={`py-4 sm:py-5 ${
                  i > 0 ? 'lg:pl-6' : ''
                } ${i < 3 ? 'lg:pr-6' : ''}`}
              >
                <div className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {item.value}
                </div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-white/68 sm:text-xs">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
