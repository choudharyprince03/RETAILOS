'use client';

import React, { useState, useEffect } from 'react';
import { StageKey } from '@/data/retailos-data';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Bot,
  Layers,
  MapPin,
  ShoppingBag,
} from 'lucide-react';

interface HeroShowcaseProps {
  onSelectSolution: (id: string) => void;
  onSelectStage: (stage: StageKey) => void;
  onScrollTo: (id: string) => void;
  onOpenRequest: (capId: string | null, type: string) => void;
}

const WORKBENCH_LENSES = [
  {
    id: 'space_planning',
    sectionId: 'space-planning',
    code: '01',
    mobileLabel: 'Space',
    shortLabel: 'Space',
    fullLabel: 'Space Planning',
    title: 'Space Planning & Planograms',
    stage: 'Stage 02 & 04 · Plan & Merchandise',
    status: 'Client Pilot',
    kpiPrimary: '+11.4%',
    kpiPrimaryLabel: 'Sales per linear ft',
    kpiSecondary: '-35%',
    kpiSecondaryLabel: 'Shelf stockouts',
  },
  {
    id: 'ai_catalog_intel',
    sectionId: 'catalogue-intelligence',
    code: '02',
    mobileLabel: 'Catalogue',
    shortLabel: 'Catalogue',
    fullLabel: 'Catalogue Intel',
    title: 'AI Catalogue Intelligence',
    stage: 'Stage 05 & 06 · Catalog & Marketplace',
    status: 'Available Now',
    kpiPrimary: '98.4%',
    kpiPrimaryLabel: 'Attribute fill rate',
    kpiSecondary: '10×',
    kpiSecondaryLabel: 'Faster SKU onboarding',
  },
  {
    id: 'geo_intel',
    sectionId: 'location-intelligence',
    code: '03',
    mobileLabel: 'Location',
    shortLabel: 'Location',
    fullLabel: 'Location Intel',
    title: 'Location Intelligence · Propheus',
    stage: 'Stage 01 · Market Discovery',
    status: 'Powered by Propheus',
    kpiPrimary: '94 / 100',
    kpiPrimaryLabel: 'Catchment confidence',
    kpiSecondary: '+22%',
    kpiSecondaryLabel: 'New-store hit rate',
  },
  {
    id: 'catalog_ai',
    sectionId: 'ai-product-imagery',
    code: '04',
    mobileLabel: 'Imagery',
    shortLabel: 'Imagery',
    fullLabel: 'AI Imagery',
    title: 'AI Product Imagery Studio',
    stage: 'Stage 05 · Catalog & Content',
    status: 'Available Now',
    kpiPrimary: '~90%',
    kpiPrimaryLabel: 'Lower content cost',
    kpiSecondary: '48 hrs',
    kpiSecondaryLabel: 'Batch turnaround',
  },
  {
    id: 'shopping_assistant',
    sectionId: 'ai-assisted-selling',
    code: '05',
    mobileLabel: 'AI Selling',
    shortLabel: 'AI Selling',
    fullLabel: 'AI Selling',
    title: 'AI-Assisted Selling & Commerce',
    stage: 'Stage 08 · Customer Experience',
    status: 'Enterprise Demo',
    kpiPrimary: '+27%',
    kpiPrimaryLabel: 'Purchase confidence',
    kpiSecondary: '-22%',
    kpiSecondaryLabel: 'Product returns',
  },
] as const;

const HERO_LEDGER = [
  { value: '+11.4%', label: 'GMROS uplift via space planning' },
  { value: '10×', label: 'Faster catalogue SKU onboarding' },
  { value: '+22%', label: 'Store hit rate via location radar' },
  { value: '~90%', label: 'Content cost cut with AI imagery' },
  { value: '-22%', label: 'Fewer returns via AI-assisted selling' },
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
              stroke="rgba(255,255,200,0.08)"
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
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-14 lg:pt-30">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Editorial Positioning & Actions */}
            <div className="lg:col-span-6">
              {/* Highlight Five Main Accelerators Badge & Deep Jump Links */}
              <div
                className="hero-in mb-4 flex flex-wrap items-center gap-2"
                style={{ ['--d' as string]: '20ms' }}
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ffc502]/30 bg-[#ffc502]/12 px-3 py-1 text-xs font-semibold text-[#ffc502] shadow-xs backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#ffc502]" />
                  <span>5 Main Accelerators:</span>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-xs">
                  {[
                    ['Space', 'space-planning'],
                    ['Catalogue', 'catalogue-intelligence'],
                    ['Location', 'location-intelligence'],
                    ['Imagery', 'ai-product-imagery'],
                    ['AI Selling', 'ai-assisted-selling'],
                  ].map(([label, sectionId]) => (
                    <a
                      key={sectionId}
                      href={`#${sectionId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        window.dispatchEvent(
                          new CustomEvent('select-accelerator', { detail: sectionId })
                        );
                        document
                          .getElementById('flagship-accelerators')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-white/90 hover:bg-white/20 transition"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <h1
                className="hero-in font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[54px]"
                style={{ ['--d' as string]: '40ms' }}
              >
                Operating Infrastructure for{' '}
                <span className="serif-italic font-normal text-[#ffc502]">
                  Modern Retail
                </span>{' '}
                Execution.
              </h1>

              <p
                className="hero-in mt-4 max-w-[520px] text-[15px] leading-relaxed text-slate-200 sm:text-[17px]"
                style={{ ['--d' as string]: '100ms' }}
              >
                Unify space planning, catalogue intelligence, location mapping, AI imagery, and assisted selling with 200+ specialized retail operators.
              </p>

              {/* Signature MOAR Kinetic Buttons */}
              <div
                className="hero-in mt-8 flex flex-wrap items-center gap-3.5"
                style={{ ['--d' as string]: '160ms' }}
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
                  className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-[13.5px] font-medium text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/16 sm:w-auto"
                >
                  <span>Explore Capabilities</span>
                  <ArrowUpRight className="h-4 w-4 text-[#ffc502]" />
                </a>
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
                {/* Top 5-Accelerator Switcher Rail */}
                <div
                  role="tablist"
                  aria-label="5 Main RetailOS Accelerators"
                  className="grid grid-cols-5 gap-1 rounded-2xl bg-[#0C1530]/75 p-1"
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
                        className={`flex items-center justify-center rounded-xl px-1 py-1.5 text-center transition min-[390px]:px-1.5 sm:px-2 sm:py-2 ${
                          active
                            ? 'bg-[#1756d7] text-white shadow-md font-semibold'
                            : 'text-white/70 hover:bg-white/6 hover:text-white'
                        }`}
                      >
                        <span className="hidden sm:inline truncate text-[11.5px] font-medium lg:text-xs">
                          {lens.shortLabel}
                        </span>
                        <span className="sm:hidden text-[10px] font-medium">
                          {lens.mobileLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Tactile High-Contrast Inner OS Card (Constant Fixed Height across all 5 tabs) */}
                <div className="mt-2.5 rounded-[18px] bg-[var(--glass-card)] p-4 text-[var(--ink)] shadow-lg sm:rounded-[22px] sm:p-5">
                  {/* Card Header (Locked single-row height) */}
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                    <h2 className="truncate font-display text-base font-semibold text-[var(--ink)] sm:text-lg">
                      {activeLens.title}
                    </h2>
                    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#1756d7]/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-cyan)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {activeLens.status}
                    </span>
                  </div>

                  {/* Constant-Height CSS Grid Stack for all 5 Artifacts (zero height shift on tab change) */}
                  <div className="mt-3.5 grid grid-cols-1 grid-rows-1">
                    {/* BESPOKE ARTIFACT 01: SPACE PLANNING & PLANOGRAM BAY */}
                    <div
                      aria-hidden={activeIdx !== 0}
                      className={`col-start-1 row-start-1 flex h-full flex-col justify-between rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5 transition-opacity duration-200 ${
                        activeIdx === 0
                          ? 'visible opacity-100 z-10'
                          : 'invisible opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between text-xs font-medium text-[var(--mut)]">
                        <span className="font-mono font-semibold text-[var(--ink)]">Bay A4 · Urban Cluster</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          94% Compliance
                        </span>
                      </div>
                      <div className="space-y-2.5 my-auto">
                        {/* Shelf 1: Eye Level */}
                        <div className="rounded-lg bg-[var(--bg-elevated)] p-2.5 border border-[var(--line)]">
                          <div className="flex items-center justify-between text-[11px] font-medium text-[var(--mut)]">
                            <span className="font-semibold text-[var(--ink)]">Eye Level</span>
                            <span className="text-[var(--accent-cyan)] font-semibold">
                              +18% GMROS · 6 Facings
                            </span>
                          </div>
                          <div className="mt-2 grid grid-cols-6 gap-1">
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                              <div
                                key={n}
                                className="h-4 rounded-xs bg-[#1756d7]"
                              />
                            ))}
                          </div>
                        </div>
                        {/* Shelf 2: Touch Level */}
                        <div className="rounded-lg bg-[var(--bg-elevated)] p-2.5 border border-[var(--line)]">
                          <div className="flex items-center justify-between text-[11px] font-medium text-[var(--mut)]">
                            <span className="font-semibold text-[var(--ink)]">Touch Level</span>
                            <span className="text-amber-700 dark:text-amber-400 font-semibold">
                              Regimen Cross-Sell · 5 Facings
                            </span>
                          </div>
                          <div className="mt-2 grid grid-cols-5 gap-1">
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

                    {/* BESPOKE ARTIFACT 02: AI CATALOGUE SPEC TICKET */}
                    <div
                      aria-hidden={activeIdx !== 1}
                      className={`col-start-1 row-start-1 flex h-full flex-col justify-between rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5 transition-opacity duration-200 ${
                        activeIdx === 1
                          ? 'visible opacity-100 z-10'
                          : 'invisible opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-medium text-[var(--mut)]">
                        <span className="font-mono font-semibold text-[var(--ink)]">MR-409 · Linen Overshirt</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          38 Attributes Verified
                        </span>
                      </div>
                      <div className="my-auto space-y-2 pt-2">
                        {[
                          ['Collar & Fit', 'Mandarin Collar · Tailored Fit', '99%'],
                          ['Composition', '55% European Linen / 45% Cotton', '98%'],
                          ['Taxonomy', 'Apparel > Men > Casual Linen', '100%'],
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

                    {/* BESPOKE ARTIFACT 03: LOCATION INTELLIGENCE RADAR */}
                    <div
                      aria-hidden={activeIdx !== 2}
                      className={`col-start-1 row-start-1 flex h-full flex-col items-center justify-center gap-3 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5 transition-opacity duration-200 sm:grid sm:grid-cols-12 ${
                        activeIdx === 2
                          ? 'visible opacity-100 z-10'
                          : 'invisible opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      <div className="flex items-center justify-center sm:col-span-5">
                        <svg viewBox="0 0 120 120" className="h-32 w-32">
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
                      <div className="w-full space-y-2 sm:col-span-7">
                        <div className="inline-flex items-center gap-1 rounded bg-[#ffc502]/20 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                          3km Catchment Ring
                        </div>
                        <div className="font-display text-sm font-semibold text-[var(--ink)]">
                          Indiranagar High-Street
                        </div>
                        <div className="text-xs text-[var(--sub)]">
                          Top 4% Affluence · 18-Mo Payback
                        </div>
                        <div className="pt-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>3.1% Cannibalization</span>
                        </div>
                      </div>
                    </div>

                    {/* BESPOKE ARTIFACT 04: AI PRODUCT IMAGERY TRIPTYCH */}
                    <div
                      aria-hidden={activeIdx !== 3}
                      className={`col-start-1 row-start-1 flex h-full flex-col justify-center gap-2.5 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5 transition-opacity duration-200 sm:grid sm:grid-cols-12 sm:items-center ${
                        activeIdx === 3
                          ? 'visible opacity-100 z-10'
                          : 'invisible opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      {/* Raw Cutout Frame */}
                      <div className="glass-well relative w-full rounded-xl border-dashed p-3 sm:col-span-5">
                        <div className="text-[10px] font-mono font-medium text-[var(--mut)]">
                          Input Flat-Lay
                        </div>
                        <div className="my-2 flex h-24 items-center justify-center rounded-lg bg-[var(--bg-elevated)] border border-[var(--line)]">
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
                        <div className="text-[11px] font-medium text-[var(--sub)]">
                          Supplier garment cut
                        </div>
                      </div>

                      {/* AI Transform Badge */}
                      <div className="flex items-center justify-center gap-1.5 py-1 sm:col-span-2 sm:flex-col sm:py-0">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ffc502] text-[#121B36] shadow-sm sm:h-8 sm:w-8">
                          <Sparkles className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-[var(--mut)]">
                          48h
                        </span>
                      </div>

                      {/* Studio Multi-Channel Outputs */}
                      <div className="w-full space-y-2.5 sm:col-span-5">
                        <div className="rounded-xl border border-[#1756d7]/25 bg-[#1756d7]/8 p-3">
                          <div className="text-xs font-semibold text-[var(--ink)]">
                            Editorial Campaign
                          </div>
                          <div className="mt-0.5 text-[11px] text-[var(--sub)]">
                            On-model drape &amp; lighting
                          </div>
                        </div>
                        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3">
                          <div className="text-xs font-semibold text-[var(--ink)]">
                            Multi-Channel Formats
                          </div>
                          <div className="mt-0.5 text-[11px] text-[var(--sub)]">
                            6 ratios + syndicated copy
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* BESPOKE ARTIFACT 05: AI-ASSISTED SELLING & GUIDED COMMERCE */}
                    <div
                      aria-hidden={activeIdx !== 4}
                      className={`col-start-1 row-start-1 flex h-full flex-col justify-between space-y-2.5 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5 transition-opacity duration-200 ${
                        activeIdx === 4
                          ? 'visible opacity-100 z-10'
                          : 'invisible opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      {/* Customer Guided Dialogue */}
                      <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-elevated)] p-2.5">
                        <div className="flex items-center justify-between text-[11px] font-medium text-[var(--mut)]">
                          <span className="font-semibold text-[var(--ink)]">Shopper Request</span>
                          <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-cyan)]">
                            Contextual Intent
                          </span>
                        </div>
                        <p className="mt-1 text-xs italic text-[var(--sub)]">
                          &ldquo;Looking for a lightweight linen blazer for warm outdoor evening galas.&rdquo;
                        </p>
                      </div>

                      {/* Retail Knowledge Graph Reasoning & Recommendation */}
                      <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-elevated)] p-2.5">
                        <div className="flex items-center justify-between text-[11px] font-medium text-[var(--mut)]">
                          <span className="font-semibold text-[var(--ink)]">RetailOS Copilot Match</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            96% Fit Confidence
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-3">
                          <div>
                            <div className="font-display text-xs font-semibold text-[var(--ink)]">
                              Riviera Deconstructed Linen Blazer · Navy
                            </div>
                            <div className="text-[11px] text-[var(--sub)]">
                              240 GSM Breathable Weave · True to Size 40R
                            </div>
                          </div>
                          <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                            In Stock
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between border-t border-[var(--line)] pt-1.5 text-[10.5px]">
                          <span className="text-[var(--mut)]">Basket Bundle Lift:</span>
                          <span className="font-medium text-amber-700 dark:text-amber-400">
                            +18% AOV with Mercer Chino
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ticket Perforation Bottom KPI & Launch Action (Locked single row on sm+) */}
                  <div className="ticket-perf mt-4 flex flex-wrap items-center justify-between gap-2 pt-3.5 sm:flex-nowrap">
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <div className="shrink-0">
                        <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                          {activeLens.kpiPrimary}
                        </div>
                        <div className="truncate text-[11px] text-[var(--mut)]">
                          {activeLens.kpiPrimaryLabel}
                        </div>
                      </div>
                      <div className="h-7 w-px shrink-0 bg-[var(--line-2)]" />
                      <div className="min-w-0">
                        <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                          {activeLens.kpiSecondary}
                        </div>
                        <div className="truncate text-[11px] text-[var(--mut)]">
                          {activeLens.kpiSecondaryLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <a
                        href={`#${activeLens.sectionId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          window.dispatchEvent(
                            new CustomEvent('select-accelerator', {
                              detail: activeLens.sectionId,
                            })
                          );
                          document
                            .getElementById('flagship-accelerators')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] hover:underline whitespace-nowrap"
                      >
                        <span>Jump to section ↓</span>
                      </a>
                      <button
                        onClick={() => onSelectSolution(activeLens.id)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1a2953] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#1756d7] whitespace-nowrap"
                      >
                        <span>Open Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#ffc502]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Docked Architectural Hero Ledger Strip with 5 Accelerator Business Outcomes */}
        <div className="relative z-10 border-t border-white/12 bg-[#0D1632]/65 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1240px] grid-cols-2 divide-white/10 px-4 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:divide-x">
            {HERO_LEDGER.map((item, i) => (
              <div
                key={item.label}
                className={`py-3.5 sm:py-4.5 ${
                  i > 0 ? 'lg:pl-5' : ''
                } ${i < 4 ? 'lg:pr-5' : ''}`}
              >
                <div className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {item.value}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/70 sm:text-xs">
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
