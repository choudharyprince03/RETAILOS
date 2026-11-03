'use client';

import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Database,
  Cpu,
  Users,
  CheckCircle2,
  AlertTriangle,
  Layers,
  MapPin,
  TrendingUp,
  Sliders,
  Bot,
  ShoppingBag,
} from 'lucide-react';

interface FiveAcceleratorsShowcaseProps {
  onOpenSolution: (id: string) => void;
  onOpenRequest: (capId: string | null, type: string) => void;
}

const GEO_ZONES = [
  {
    id: 'A1',
    name: 'North Transit Hub',
    score: 78,
    affluence: 72,
    footfall: 88,
    whitespace: 74,
    payback: '22 mos',
    verdict: 'Viable Site',
  },
  {
    id: 'A2',
    name: 'Old Industrial Belt',
    score: 54,
    affluence: 48,
    footfall: 52,
    whitespace: 62,
    payback: '36+ mos',
    verdict: 'Hold / Skip',
  },
  {
    id: 'A3',
    name: 'University Quarter',
    score: 86,
    affluence: 79,
    footfall: 94,
    whitespace: 84,
    payback: '19 mos',
    verdict: 'Strong Fit',
  },
  {
    id: 'B1',
    name: 'West Mall Corridor',
    score: 71,
    affluence: 81,
    footfall: 76,
    whitespace: 56,
    payback: '25 mos',
    verdict: 'Cannibalizes #14',
  },
  {
    id: 'B2',
    name: 'East High-Street Core',
    score: 94,
    affluence: 96,
    footfall: 92,
    whitespace: 95,
    payback: '16 mos',
    verdict: 'Prime Flagship',
  },
  {
    id: 'B3',
    name: 'Tech Park Promenade',
    score: 89,
    affluence: 91,
    footfall: 87,
    whitespace: 88,
    payback: '18 mos',
    verdict: 'Priority #2',
  },
];

export default function FiveAcceleratorsShowcase({
  onOpenSolution,
  onOpenRequest,
}: FiveAcceleratorsShowcaseProps) {
  // Accelerator 1: Space Planning state
  const [planoMode, setPlanoMode] = useState<'before' | 'after'>('after');

  // Accelerator 2: Catalogue Intelligence state
  const [catalogMode, setCatalogMode] = useState<'before' | 'after'>('after');

  // Accelerator 3: Location Intelligence state
  const [selectedGeoIdx, setSelectedGeoIdx] = useState<number>(4);
  const activeZone = GEO_ZONES[selectedGeoIdx];

  // Accelerator 4: AI Product Imagery state
  const [imageryRatio, setImageryRatio] = useState<'1:1' | '4:5' | '9:16' | '16:9'>('4:5');
  const [imageryMode, setImageryMode] = useState<'before' | 'after'>('after');

  // Accelerator 5: AI-Assisted Selling state
  const [sellingMode, setSellingMode] = useState<'dialogue' | 'reasoning'>('dialogue');

  return (
    <div className="relative space-y-16 py-12 sm:space-y-24 sm:py-20">
      {/* =========================================================================
          SECTION 1: SPACE PLANNING & PLANOGRAMS
          ========================================================================= */}
      <section
        id="space-planning"
        aria-label="Accelerator 01: Space Planning & Planograms"
        className="relative mx-auto max-w-[1240px] px-4 scroll-mt-28 sm:px-8"
      >
        <ScrollReveal>
          <div className="apple-glass overflow-hidden rounded-[28px] border border-[var(--line-2)] p-6 sm:p-9 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
              {/* Left Column: Outcome, Problem & Metrics */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bdg pilot">Client Pilot</span>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                    ACCELERATOR 01 · MERCHANDISING
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[36px] leading-[1.14]">
                  Space Planning &amp; Planograms.{' '}
                  <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                    +11.4% GMROS.
                  </span>
                </h2>

                <p className="text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
                  Static national planograms leave margin on the table. RetailOS generates
                  cluster-specific bay and shelf planograms dynamically aligned to local store velocity,
                  shelf holding power, and automated photo compliance.
                </p>

                {/* Quantitative Impact Strip */}
                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                      +11.4%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Sales / Lin Ft</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                      -35%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Shelf Stockouts</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-xl">
                      94%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Compliance</div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    onClick={() => onOpenRequest('space_planning', 'pilot')}
                    className="btn-moar-gold"
                  >
                    <span>Scope Space Planning Pilot</span>
                    <span className="btn-moar-gold-disc">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenSolution('space_planning')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline px-2 py-1"
                  >
                    <span>Inspect Full Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Shelf Workbench */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4 sm:p-6 shadow-xs">
                  {/* Mode Selector */}
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-3">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      Cluster Bay Simulation · Urban A4
                    </span>
                    <div className="inline-flex rounded-full bg-[var(--surface-solid)] p-1 border border-[var(--line-2)] shadow-xs">
                      <button
                        onClick={() => setPlanoMode('before')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          planoMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        National Baseline
                      </button>
                      <button
                        onClick={() => setPlanoMode('after')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          planoMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        RetailOS Cluster
                      </button>
                    </div>
                  </div>

                  {planoMode === 'before' ? (
                    <div className="mt-4 rounded-xl border border-dashed border-rose-400/40 bg-[var(--surface-solid)] p-4">
                      <div className="flex items-center justify-between text-xs font-semibold text-rose-600">
                        <span className="inline-flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Static National Layout (One Size Fits None)
                        </span>
                        <span className="font-mono text-[11px] text-[var(--mut)]">61% GMROS EFFICIENCY</span>
                      </div>
                      <div className="mt-3 space-y-2 text-xs">
                        <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-900 dark:text-rose-200">
                          Top-selling SKUs capped at 2 facings, leading to mid-shift stockouts and lost revenue.
                        </div>
                        <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-900 dark:text-rose-200">
                          Slow-moving SKUs over-allocated prime eye-level shelf space.
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3.5">
                      {/* Shelf 1: Eye Level */}
                      <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3.5">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="font-semibold text-[var(--ink)]">
                            Shelf 01 · Eye-Level Velocity
                          </span>
                          <span className="font-semibold text-[var(--accent-cyan)]">
                            +18% GMROS · 6 Facings Dynamic
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div
                              key={n}
                              className="flex h-10 items-center justify-center rounded-md bg-[#1756d7] text-[10px] font-semibold text-white shadow-xs"
                            >
                              SKU {n}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Shelf 2: Touch Level */}
                      <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3.5">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="font-semibold text-[var(--ink)]">
                            Shelf 02 · Basket Cross-Sell
                          </span>
                          <span className="font-semibold text-amber-700 dark:text-amber-400">
                            Regimen Alignment · 5 Facings
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <div
                              key={n}
                              className="flex h-9 items-center justify-center rounded-md bg-[#ffc502] text-[10px] font-semibold text-[#121B36] shadow-xs"
                            >
                              Regimen {n}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[var(--mut)] pt-1">
                        <span>Store Reset Execution: 4 Weeks Scoped</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          Automated CV Camera Audit Enabled
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 2: CATALOGUE INTELLIGENCE
          ========================================================================= */}
      <section
        id="catalogue-intelligence"
        aria-label="Accelerator 02: AI Catalogue Intelligence"
        className="relative mx-auto max-w-[1240px] px-4 scroll-mt-28 sm:px-8"
      >
        <ScrollReveal>
          <div className="apple-glass overflow-hidden rounded-[28px] border border-[var(--line-2)] p-6 sm:p-9 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
              {/* Right Column (on mobile first or ordered): Live SKU Extraction Table */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4 sm:p-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-3">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      SKU Extraction Engine · MR-409
                    </span>
                    <div className="inline-flex rounded-full bg-[var(--surface-solid)] p-1 border border-[var(--line-2)] shadow-xs">
                      <button
                        onClick={() => setCatalogMode('before')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          catalogMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        Raw Vendor File
                      </button>
                      <button
                        onClick={() => setCatalogMode('after')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          catalogMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        Enriched Spec
                      </button>
                    </div>
                  </div>

                  {catalogMode === 'before' ? (
                    <div className="mt-4 rounded-xl border border-dashed border-rose-400/40 bg-[var(--surface-solid)] p-4">
                      <div className="flex items-center justify-between text-xs font-semibold text-rose-600">
                        <span className="inline-flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Unstructured Supplier Spreadsheet
                        </span>
                        <span className="font-mono text-[11px] text-[var(--mut)]">12-DAY BACKLOG</span>
                      </div>
                      <div className="mt-3 space-y-2 font-mono text-[11px] text-rose-800 dark:text-rose-300">
                        <div className="rounded bg-rose-500/10 p-2">
                          [ERROR] Missing mandatory taxonomy: sleeve_length, care_code, gtin14
                        </div>
                        <div className="rounded bg-rose-500/10 p-2">
                          [REJECT] Marketplace syndication failed for 2 channels
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-2.5">
                      {[
                        ['Collar & Fit', 'Mandarin Collar · Tailored Relaxed Fit', '99% Confidence'],
                        ['Fabric & Weave', '55% European Linen / 45% Organic Cotton', '98% Confidence'],
                        ['Taxonomy Code', 'Apparel > Men > Shirts > Casual Linen', '100% Validated'],
                        ['Marketplace Syndication', 'Amazon (US/UK) · Shopify · Myntra · Ajio', 'Ready to Live'],
                      ].map(([field, val, conf]) => (
                        <div
                          key={field}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3 text-xs"
                        >
                          <span className="font-medium text-[var(--mut)]">{field}</span>
                          <span className="truncate font-semibold text-[var(--ink)]">{val}</span>
                          <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                            {conf}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Left Column: Outcome, Problem & Metrics */}
              <div className="order-1 lg:order-2 lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bdg available">Available Now</span>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                    ACCELERATOR 02 · CATALOG &amp; CONTENT
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[36px] leading-[1.14]">
                  AI Catalogue Intelligence.{' '}
                  <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                    10× Faster Onboarding.
                  </span>
                </h2>

                <p className="text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
                  Supplier spreadsheets arrive with missing attributes, inconsistent sizing, and unsearchable copy.
                  RetailOS inspects raw images and vendor rows to populate 20+ mandatory attributes, map taxonomy,
                  and guarantee zero channel rejections.
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                      98.4%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Attribute Fill Rate</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                      10×
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Onboarding Speed</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-xl">
                      &lt;1%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Channel Rejection</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    onClick={() => onOpenRequest('ai_catalog_intel', 'pilot')}
                    className="btn-moar-gold"
                  >
                    <span>Scope Catalogue Pilot</span>
                    <span className="btn-moar-gold-disc">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenSolution('ai_catalog_intel')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline px-2 py-1"
                  >
                    <span>Inspect Full Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 3: LOCATION INTELLIGENCE (PROPHEUS PARTNER)
          ========================================================================= */}
      <section
        id="location-intelligence"
        aria-label="Accelerator 03: Location Intelligence · Propheus"
        className="relative mx-auto max-w-[1240px] px-4 scroll-mt-28 sm:px-8"
      >
        <ScrollReveal>
          <div className="apple-glass overflow-hidden rounded-[28px] border border-[var(--line-2)] p-6 sm:p-9 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
              {/* Left Column: Value Proposition & Telemetry */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bdg propheus">Powered by Propheus</span>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                    ACCELERATOR 03 · RETAIL INTELLIGENCE
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[36px] leading-[1.14]">
                  Location Intelligence.{' '}
                  <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                    +22% Hit Rate.
                  </span>
                </h2>

                <p className="text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
                  Stop opening stores by gut feel. Powered by the Propheus Digital Atlas, RetailOS screens
                  prospective mall and high-street locations against 3km catchment affluence, white-space density,
                  and cannibalization thresholds.
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                      +22%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Store Hit Rate</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                      18 Mo
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Payback Velocity</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-xl">
                      3.1%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Cannibalization Cap</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    onClick={() => onOpenRequest('geo_intel', 'pilot')}
                    className="btn-moar-gold"
                  >
                    <span>Scope Location Pilot</span>
                    <span className="btn-moar-gold-disc">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenSolution('geo_intel')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline px-2 py-1"
                  >
                    <span>Inspect Geo-Atlas Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Spatial Radar & Zone Inspector */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4 sm:p-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-3">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      Propheus Spatial Catchment Engine
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      Live Telemetry
                    </span>
                  </div>

                  {/* Interactive Zone Selectors */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {GEO_ZONES.slice(2, 5).map((z, i) => {
                      const idx = i + 2;
                      const active = selectedGeoIdx === idx;
                      return (
                        <button
                          key={z.id}
                          onClick={() => setSelectedGeoIdx(idx)}
                          className={`rounded-xl border p-2.5 text-left transition ${
                            active
                              ? 'border-[#1756d7] bg-[#1756d7]/10 shadow-xs'
                              : 'border-[var(--line)] bg-[var(--bg-elevated)] hover:border-[var(--line-2)]'
                          }`}
                        >
                          <div className="font-mono text-[10px] font-semibold text-[var(--mut)]">
                            {z.id} · {z.payback}
                          </div>
                          <div className="mt-1 font-display text-xs font-semibold text-[var(--ink)] truncate">
                            {z.name}
                          </div>
                          <div className="mt-1 font-mono text-[11px] font-bold text-[var(--accent-cyan)]">
                            Score {z.score}/100
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Detailed Selected Site Metrics */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4">
                    <div className="sm:col-span-4 flex items-center justify-center">
                      <svg viewBox="0 0 120 120" className="h-24 w-24">
                        <circle cx="60" cy="60" r="50" fill="rgba(23,86,215,0.06)" stroke="rgba(23,86,215,0.22)" strokeDasharray="3 3" />
                        <circle cx="60" cy="60" r="32" fill="rgba(23,86,215,0.12)" stroke="rgba(23,86,215,0.35)" />
                        <circle cx="60" cy="60" r="14" fill="rgba(255,197,2,0.3)" stroke="#ffc502" strokeWidth="1.5" />
                        <circle cx="60" cy="60" r="4.5" fill="#1756d7" />
                        <circle cx="82" cy="40" r="3.5" fill="#10b981" />
                        <circle cx="38" cy="76" r="3" fill="#f59e0b" />
                      </svg>
                    </div>

                    <div className="sm:col-span-8 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[var(--ink)]">{activeZone.name}</span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          {activeZone.verdict}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-[var(--sub)]">
                        <div>
                          <div className="text-[10px] text-[var(--mut)]">Affluence</div>
                          <div className="font-semibold text-[var(--ink)]">{activeZone.affluence}%</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-[var(--mut)]">Footfall</div>
                          <div className="font-semibold text-[var(--ink)]">{activeZone.footfall}%</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-[var(--mut)]">Payback</div>
                          <div className="font-semibold text-[var(--ink)]">{activeZone.payback}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 4: AI PRODUCT IMAGERY STUDIO
          ========================================================================= */}
      <section
        id="ai-product-imagery"
        aria-label="Accelerator 04: AI Product Imagery Studio"
        className="relative mx-auto max-w-[1240px] px-4 scroll-mt-28 sm:px-8"
      >
        <ScrollReveal>
          <div className="apple-glass overflow-hidden rounded-[28px] border border-[var(--line-2)] p-6 sm:p-9 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
              {/* Right Column (on mobile first or ordered): Creative Light-Table */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4 sm:p-6 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-2)] pb-3">
                    <div className="inline-flex rounded-full bg-[var(--surface-solid)] p-1 border border-[var(--line-2)] shadow-xs">
                      <button
                        onClick={() => setImageryMode('before')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          imageryMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        Physical Studio Shoot
                      </button>
                      <button
                        onClick={() => setImageryMode('after')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          imageryMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        RetailOS AI Light-Table
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      {(['1:1', '4:5', '9:16', '16:9'] as const).map((r) => (
                        <button
                          key={r}
                          onClick={() => {
                            setImageryRatio(r);
                            setImageryMode('after');
                          }}
                          className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                            imageryRatio === r
                              ? 'bg-[#ffc502] text-[#121B36]'
                              : 'bg-[var(--surface-solid)] text-[var(--sub)] hover:text-[var(--ink)] border border-[var(--line)]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {imageryMode === 'before' ? (
                    <div className="mt-4 rounded-xl border border-dashed border-rose-400/40 bg-[var(--surface-solid)] p-4">
                      <div className="flex items-center justify-between text-xs font-semibold text-rose-600">
                        <span className="inline-flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Physical Photography Bottleneck
                        </span>
                        <span className="font-mono text-[11px] text-[var(--mut)]">3–5 WEEKS LEAD TIME</span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-950 dark:text-rose-200">
                          $180 – $450 cost per SKU shoot
                        </div>
                        <div className="rounded-lg bg-rose-500/10 p-2.5 text-rose-950 dark:text-rose-200">
                          Single model, fixed aspect crop
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-col sm:grid sm:grid-cols-12 gap-3 items-center">
                      <div className="sm:col-span-5 w-full rounded-xl border border-dashed border-[var(--line-2)] bg-[var(--bg-elevated)] p-3 text-center">
                        <div className="font-mono text-[10px] text-[var(--mut)]">Raw Packshot Cutout</div>
                        <div className="my-2 flex h-20 items-center justify-center">
                          <svg viewBox="0 0 64 64" className="h-12 w-12 text-[var(--mut)]" fill="none">
                            <path d="M22 12L32 17L42 12L54 20L49 30L43 27V52H21V27L15 30L10 20L22 12Z" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                          </svg>
                        </div>
                        <div className="text-[11px] font-medium text-[var(--sub)]">1 Flat Supplier Cutout</div>
                      </div>

                      <div className="sm:col-span-2 flex items-center justify-center flex-col py-1">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffc502] text-[#121B36] shadow-sm">
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <span className="mt-1 font-mono text-[10px] font-bold text-[var(--accent-cyan)]">48 hrs</span>
                      </div>

                      <div className="sm:col-span-5 w-full space-y-2">
                        <div className="rounded-xl border border-[#1756d7]/20 bg-[#1756d7]/8 p-2.5">
                          <div className="font-display text-xs font-semibold text-[var(--ink)]">
                            Editorial Campaign ({imageryRatio})
                          </div>
                          <div className="text-[11px] text-[var(--sub)]">
                            On-model drape, natural shadows &amp; lighting
                          </div>
                        </div>
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/8 p-2.5">
                          <div className="font-display text-xs font-semibold text-[var(--ink)]">
                            Multi-Channel Syndication
                          </div>
                          <div className="text-[11px] text-[var(--sub)]">
                            Ready for Amazon, Shopify &amp; social feeds
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Left Column: Outcome, Problem & Metrics */}
              <div className="order-1 lg:order-2 lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bdg available">Available Now</span>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                    ACCELERATOR 04 · CREATIVE &amp; CONTENT
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[36px] leading-[1.14]">
                  AI Product Imagery Studio.{' '}
                  <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                    ~90% Cost Cut.
                  </span>
                </h2>

                <p className="text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
                  Turn a single supplier packshot or mannequin photo into on-model, lifestyle, and multi-ratio
                  creative packs at ~90% lower production cost, delivered in 48 hours with human brand QA.
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                      ~90%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Lower Shoot Cost</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                      48 hrs
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Batch Turnaround</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-xl">
                      4×
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Formats / SKU</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    onClick={() => onOpenRequest('catalog_ai', 'pilot')}
                    className="btn-moar-gold"
                  >
                    <span>Scope Imagery Pilot</span>
                    <span className="btn-moar-gold-disc">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenSolution('catalog_ai')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline px-2 py-1"
                  >
                    <span>Inspect Studio Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 5: AI-ASSISTED SELLING & CONVERSATIONAL COMMERCE
          ========================================================================= */}
      <section
        id="ai-assisted-selling"
        aria-label="Accelerator 05: AI-Assisted Selling & Conversational Commerce"
        className="relative mx-auto max-w-[1240px] px-4 scroll-mt-28 sm:px-8"
      >
        <ScrollReveal>
          <div className="apple-glass overflow-hidden rounded-[28px] border border-[var(--line-2)] p-6 sm:p-9 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
              {/* Left Column: Outcome, Problem & Metrics */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bdg soon">Enterprise Demo</span>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                    ACCELERATOR 05 · CUSTOMER EXPERIENCE
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[36px] leading-[1.14]">
                  AI-Assisted Selling.{' '}
                  <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                    -22% Return Loops.
                  </span>
                </h2>

                <p className="text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
                  Shoppers abandon when overwhelmed by choice, and return items when sizing or fabric falls short.
                  RetailOS powers a conversational intelligence agent grounded in your catalogue, fit profiles,
                  and live store inventory to guide shoppers to the right purchase the first time.
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--accent-cyan)] sm:text-xl">
                      +27%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Purchase Confidence</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                      -22%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Size Returns</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3 text-center">
                    <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-xl">
                      +18%
                    </div>
                    <div className="text-[10.5px] font-medium text-[var(--mut)]">Cross-Sell AOV</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    onClick={() => onOpenRequest('shopping_assistant', 'pilot')}
                    className="btn-moar-gold"
                  >
                    <span>Scope AI Selling Pilot</span>
                    <span className="btn-moar-gold-disc">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenSolution('shopping_assistant')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline px-2 py-1"
                  >
                    <span>Inspect Selling Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Conversational Simulation Deck */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4 sm:p-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-3">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      Guided Commerce Agent · Live POS Grounding
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      Grounded In Inventory
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {/* Shopper Dialogue Input */}
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3.5">
                      <div className="flex items-center justify-between text-[11px] font-medium text-[var(--mut)]">
                        <span>Shopper Intent</span>
                        <span className="rounded bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-cyan)]">
                          Contextual Match
                        </span>
                      </div>
                      <p className="mt-1 text-xs italic text-[var(--sub)]">
                        &ldquo;I need a breathable blazer for a 3-day summer business conference in Dubai.&rdquo;
                      </p>
                    </div>

                    {/* Agent Reasoning & Product Match */}
                    <div className="rounded-xl border border-[#1756d7]/20 bg-[#1756d7]/6 p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--accent-cyan)]">
                          RetailOS Recommendation
                        </span>
                        <span className="font-mono text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
                          96% Fit &amp; Climate Match
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-display text-sm font-semibold text-[var(--ink)]">
                            Riviera Deconstructed Italian Linen Blazer · Navy
                          </div>
                          <div className="text-xs text-[var(--sub)]">
                            240 GSM Breathable Linen · Structured Lapel · True to Size 40R
                          </div>
                        </div>
                        <span className="shrink-0 rounded bg-emerald-500/15 px-2.5 py-1 text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300">
                          In Stock (Store &amp; Online)
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-2 text-xs">
                        <span className="text-[var(--mut)]">Dynamic Cross-Sell:</span>
                        <span className="font-semibold text-amber-700 dark:text-amber-400">
                          +18% Bundle Lift with Mercer Non-Iron Chinos
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          3-LAYER ARCHITECTURE PIPELINE OVERLAY
          ========================================================================= */}
      <section
        aria-label="Three-Layer RetailOS Integration"
        className="relative mx-auto max-w-[1240px] px-4 sm:px-8"
      >
        <ScrollReveal>
          <div className="moar-navy-stage relative overflow-hidden rounded-[28px] border border-white/10 p-6 text-white shadow-xl sm:p-9 lg:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-md">
                <span className="moar-kicker-light">Zero ERP Rip-and-Replace</span>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-white sm:text-[30px]">
                  Overlays Your Existing Stack in{' '}
                  <span className="serif-italic font-normal text-[#ffc502]">
                    4–8 Weeks.
                  </span>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  Every workflow runs inside tenant-isolated VPC infrastructure with 200+ MOAR retail operators
                  governing output quality.
                </p>
              </div>

              {/* 3 Connected Architectural Pipeline Nodes */}
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    step: 'LAYER 01',
                    icon: Database,
                    title: 'Your ERP, PIM & POS',
                    desc: 'SAP, Oracle, Shopify, marketplaces & store feeds.',
                  },
                  {
                    step: 'LAYER 02',
                    icon: Cpu,
                    title: 'RetailOS + Propheus AI',
                    desc: 'Space, catalogue, location, imagery & selling models.',
                  },
                  {
                    step: 'LAYER 03',
                    icon: Users,
                    title: '200+ MOAR Operators',
                    desc: 'Human-in-the-loop QA & managed pilot execution.',
                  },
                ].map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.step}
                      className="rounded-2xl border border-white/14 bg-white/7 p-4 backdrop-blur-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold text-[#ffc502]">
                          {node.step}
                        </span>
                        <Icon className="h-4 w-4 text-[#8AB2FF]" />
                      </div>
                      <div className="mt-2 font-display text-sm font-semibold text-white">
                        {node.title}
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-white/70">
                        {node.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
              <div className="flex flex-wrap items-center gap-4 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#ffc502]" />
                  No cross-client model training
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#ffc502]" />
                  Scoped on your own SKU &amp; store cohort
                </span>
              </div>

              <button
                onClick={() => onOpenRequest(null, 'pilot')}
                className="btn-moar-gold"
              >
                <span>Book an Architecture Session</span>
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
