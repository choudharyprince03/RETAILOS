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
} from 'lucide-react';

interface FlagshipScrollChaptersProps {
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

export default function FlagshipScrollChapters({
  onOpenSolution,
  onOpenRequest,
}: FlagshipScrollChaptersProps) {
  const [imageryRatio, setImageryRatio] = useState<'1:1' | '4:5' | '9:16' | '16:9'>('4:5');
  const [imageryMode, setImageryMode] = useState<'before' | 'after'>('after');
  const [catalogMode, setCatalogMode] = useState<'before' | 'after'>('after');
  const [planoMode, setPlanoMode] = useState<'before' | 'after'>('after');
  const [selectedGeoIdx, setSelectedGeoIdx] = useState<number>(4);

  const activeZone = GEO_ZONES[selectedGeoIdx];

  return (
    <section
      id="flagshipSec"
      className="relative mx-auto max-w-[1240px] px-4 py-18 sm:px-8 sm:py-24"
    >
      {/* Split Architectural Section Header */}
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--line-2)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="moar-kicker">Flagship Accelerators</span>
            <h2 className="mt-3.5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[var(--ink)] sm:text-[44px]">
              Five Flagship Accelerators.{' '}
              <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                One Retail Core.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
            Compare legacy manual retail workflows against MOAR RetailOS across all five
            core accelerators, or launch any accelerator&apos;s full executive briefing.
          </p>
        </div>
      </ScrollReveal>

      {/* ASYMMETRIC 12-COLUMN MOSAIC */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* ================================================================
            ROW 1 · LEFT (7 COLS): AI PRODUCT IMAGERY LIGHT-TABLE
            ================================================================ */}
        <div className="lg:col-span-7">
          <ScrollReveal>
            <div
              id="chap-0"
              className="apple-glass flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-5 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="bdg available">Available Now</span>
                  <span className="font-mono text-[11px] font-medium text-[var(--mut)]">
                    Catalog &amp; Content
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                  AI Product Imagery Studio
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--sub)]">
                  Turn a single supplier packshot into studio-grade on-model,
                  editorial lifestyle, and channel-cropped creative packs at ~90%
                  lower production cost.
                </p>

                {/* Interactive Creative Light-Table */}
                <div className="bento-aura-blue mt-5 rounded-2xl border border-[var(--line)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex rounded-full bg-[var(--surface-solid)] p-1 shadow-xs border border-[var(--line)]">
                      <button
                        type="button"
                        onClick={() => setImageryMode('before')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          imageryMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        Baseline Shoot
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageryMode('after')}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          imageryMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        RetailOS AI Studio
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      {(['1:1', '4:5', '9:16', '16:9'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setImageryRatio(r);
                            setImageryMode('after');
                          }}
                          className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                            imageryRatio === r
                              ? 'bg-[#ffc502] text-[#121B36]'
                              : 'bg-[var(--surface-solid)] text-[var(--sub)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {imageryMode === 'before' ? (
                    <div className="mt-4 rounded-xl border border-dashed border-rose-400/50 bg-[var(--surface-solid)] p-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-rose-600">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Traditional Studio Bottleneck
                        </span>
                        <span className="font-mono text-[11px] text-[var(--mut)]">
                          3–5 WEEKS LEAD TIME
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
                        <div className="rounded-lg bg-[var(--surface-1)] p-2.5">
                          <div className="text-[10.5px] text-[var(--mut)]">Input</div>
                          <div className="mt-0.5 font-semibold text-[var(--ink)]">
                            1 Flat Cutout
                          </div>
                        </div>
                        <div className="rounded-lg bg-[var(--surface-1)] p-2.5">
                          <div className="text-[10.5px] text-[var(--mut)]">Cost / SKU</div>
                          <div className="mt-0.5 font-semibold text-rose-600">
                            $180 – $450
                          </div>
                        </div>
                        <div className="rounded-lg bg-[var(--surface-1)] p-2.5">
                          <div className="text-[10.5px] text-[var(--mut)]">Channels</div>
                          <div className="mt-0.5 font-semibold text-[var(--ink)]">
                            Manual re-crop
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          frame: `ON-MODEL · ${imageryRatio}`,
                          title: 'Studio Drape & Pose',
                          meta: 'Identity & garment weave locked',
                          accent: 'border-[#1756d7]/30',
                          tagBg: 'bg-[#1756d7]/12 text-[var(--accent-cyan)]',
                        },
                        {
                          frame: `LIFESTYLE · ${imageryRatio}`,
                          title: 'Contextual Scene',
                          meta: 'Daylight architectural shadows',
                          accent: 'border-emerald-500/30',
                          tagBg: 'bg-emerald-500/12 text-emerald-600',
                        },
                        {
                          frame: 'CHANNEL PACK + QA',
                          title: '96 / 100 Brand QA',
                          meta: 'Amazon, Shopify & Meta ready',
                          accent: 'border-[#ffc502]/50',
                          tagBg: 'bg-[#ffc502]/25 text-amber-700',
                        },
                      ].map((card) => (
                        <div
                          key={card.title}
                          className={`relative rounded-xl border ${card.accent} bg-[var(--surface-solid)] p-3.5 shadow-xs`}
                        >
                          {/* Corner Crop Marks */}
                          <span className="
                            pointer-events-none absolute top-2 right-2 font-mono text-[10px] text-[var(--mut)]
                          ">
                            ⌜⌝
                          </span>
                          <span
                            className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${card.tagBg}`}
                          >
                            {card.frame}
                          </span>
                          <div className="mt-3 font-display text-sm font-semibold text-[var(--ink)]">
                            {card.title}
                          </div>
                          <div className="mt-1 text-xs leading-relaxed text-[var(--sub)]">
                            {card.meta}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="ticket-perf mt-5 flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="flex items-center gap-5 text-xs">
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      ~90%
                    </strong>{' '}
                    <span className="text-[var(--mut)]">Lower content cost</span>
                  </span>
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      48 hrs
                    </strong>{' '}
                    <span className="text-[var(--mut)]">Batch SLA</span>
                  </span>
                </div>
                <button
                  onClick={() => onOpenSolution('catalog_ai')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] transition hover:translate-x-0.5"
                >
                  <span>Launch Studio Briefing</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ================================================================
            ROW 1 · RIGHT (5 COLS): AI CATALOG SKU SPECIFICATION TICKET
            ================================================================ */}
        <div className="lg:col-span-5">
          <ScrollReveal delayMs={60}>
            <div
              id="chap-1"
              className="apple-glass flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-5 sm:p-7"
            >
              <div>
                {/* Retail Hang-Tag Header with Barcode Motif */}
                <div className="flex items-center justify-between gap-2">
                  <span className="bdg available">Available Now</span>
                  {/* Minimal Retail Barcode Graphic */}
                  <div
                    aria-hidden="true"
                    className="flex h-4 items-center gap-[2px] opacity-40"
                  >
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2].map((w, idx) => (
                      <span
                        key={idx}
                        style={{ width: `${w}px` }}
                        className="h-full bg-[var(--ink)]"
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                  AI Catalog Intelligence
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--sub)]">
                  Auto-extract 35+ taxonomy attributes, channel-compliant titles,
                  and readiness scores from messy vendor spreadsheets.
                </p>

                {/* SKU Spec Ticket Body */}
                <div className="bento-aura-gold mt-5 rounded-2xl border border-[var(--line)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-full bg-[var(--surface-solid)] p-1 border border-[var(--line)]">
                      <button
                        type="button"
                        onClick={() => setCatalogMode('before')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          catalogMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)]'
                        }`}
                      >
                        Raw Vendor CSV
                      </button>
                      <button
                        type="button"
                        onClick={() => setCatalogMode('after')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          catalogMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)]'
                        }`}
                      >
                        Enriched PDP
                      </button>
                    </div>
                    <span className="font-mono text-[10.5px] text-[var(--mut)]">
                      #MR-JKT-409
                    </span>
                  </div>

                  {catalogMode === 'before' ? (
                    <div className="mt-3.5 rounded-xl bg-[var(--surface-solid)] p-3.5 font-mono text-xs border border-rose-400/35">
                      <div className="text-rose-600 font-semibold">
                        &quot;MENS LINEN SHIRT NVY L&quot;
                      </div>
                      <div className="mt-2 text-[11px] text-[var(--sub)]">
                        • 4 / 24 attributes populated (17%)
                        <br />• Rejected by Amazon &amp; Myntra feed QA
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3.5 rounded-xl bg-[var(--surface-solid)] p-3.5 border border-[var(--line)]">
                      <div className="text-xs font-semibold text-[var(--ink)]">
                        Men&apos;s Tailored Mandarin-Collar Linen Overshirt — Navy
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10.5px]">
                        <span className="rounded-md bg-[#1756d7]/10 px-2 py-0.5 font-medium text-[var(--accent-cyan)]">
                          Collar: Mandarin (99%)
                        </span>
                        <span className="rounded-md bg-[#1756d7]/10 px-2 py-0.5 font-medium text-[var(--accent-cyan)]">
                          55% Linen / 45% Cotton
                        </span>
                        <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 font-medium text-emerald-600">
                          4 Channels Mapped
                        </span>
                      </div>
                      {/* Attribute completeness bar */}
                      <div className="mt-3">
                        <div className="flex justify-between text-[10.5px] font-medium">
                          <span className="text-[var(--mut)]">Catalog QA Score</span>
                          <span className="text-emerald-600 font-semibold">98.4%</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                          <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-[#1756d7] to-emerald-500" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="ticket-perf mt-5 flex items-center justify-between gap-2 pt-4">
                <button
                  onClick={() => onOpenRequest('ai_catalog_intel', 'pilot')}
                  className="text-xs font-medium text-[var(--sub)] hover:text-[var(--ink)]"
                >
                  Scope 4–8 wk pilot →
                </button>
                <button
                  onClick={() => onOpenSolution('ai_catalog_intel')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] transition hover:translate-x-0.5"
                >
                  <span>Open Briefing</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ================================================================
            ROW 2 · LEFT (5 COLS): CLUSTER SPACE & PLANOGRAM SHELF ELEVATION
            ================================================================ */}
        <div className="lg:col-span-5">
          <ScrollReveal>
            <div
              id="chap-2"
              className="apple-glass flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-5 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="bdg pilot">Client Pilot</span>
                  <span className="font-mono text-[11px] font-medium text-[var(--mut)]">
                    Plan &amp; Merchandise
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                  Space &amp; Cluster Planograms
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--sub)]">
                  Replace static national store templates with store-cluster bays
                  optimized for local velocity and gross margin return on space.
                </p>

                {/* Visual Physical Shelf-Bay Elevation */}
                <div className="bento-aura-teal mt-5 rounded-2xl border border-[var(--line)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-full bg-[var(--surface-solid)] p-1 border border-[var(--line)]">
                      <button
                        type="button"
                        onClick={() => setPlanoMode('before')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          planoMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)]'
                        }`}
                      >
                        National Template
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlanoMode('after')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          planoMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)]'
                        }`}
                      >
                        AI Cluster Bay
                      </button>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        planoMode === 'after' ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {planoMode === 'after' ? '+11.4% $/FT' : '3 STOCKOUTS'}
                    </span>
                  </div>

                  {/* 3 Physical Shelf Tiers with Colored SKU Facing Blocks */}
                  <div className="mt-3.5 space-y-2.5">
                    {/* Tier 1 */}
                    <div className="rounded-xl bg-[var(--surface-solid)] p-2.5 border border-[var(--line)]">
                      <div className="flex justify-between text-[10px] font-mono text-[var(--mut)]">
                        <span>EYE LEVEL</span>
                        <span>
                          {planoMode === 'after'
                            ? 'LOCAL HERO · 6 FACINGS'
                            : 'UNDER-FACED · OOS'}
                        </span>
                      </div>
                      <div className="mt-1.5 grid grid-cols-6 gap-1">
                        {planoMode === 'after'
                          ? [1, 2, 3, 4, 5, 6].map((i) => (
                              <div
                                key={i}
                                className="h-5 rounded-xs bg-[#1756d7]"
                              />
                            ))
                          : [1, 2, 3, 4, 5, 6].map((i) => (
                              <div
                                key={i}
                                className={`h-5 rounded-xs ${
                                  i > 2
                                    ? 'border border-dashed border-rose-400 bg-rose-500/10'
                                    : 'bg-slate-400/50'
                                }`}
                              />
                            ))}
                      </div>
                    </div>

                    {/* Tier 2 */}
                    <div className="rounded-xl bg-[var(--surface-solid)] p-2.5 border border-[var(--line)]">
                      <div className="flex justify-between text-[10px] font-mono text-[var(--mut)]">
                        <span>TOUCH LEVEL</span>
                        <span>
                          {planoMode === 'after'
                            ? 'HIGH-GMROS ADJACENCY'
                            : 'SLOW-MOVER OVERSTOCK'}
                        </span>
                      </div>
                      <div className="mt-1.5 grid grid-cols-5 gap-1">
                        {planoMode === 'after'
                          ? [1, 2, 3, 4, 5].map((i) => (
                              <div
                                key={i}
                                className="h-5 rounded-xs bg-[#ffc502]"
                              />
                            ))
                          : [1, 2, 3, 4, 5].map((i) => (
                              <div
                                key={i}
                                className="h-5 rounded-xs bg-slate-400/40"
                              />
                            ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ticket-perf mt-5 flex items-center justify-between gap-2 pt-4">
                <div className="text-xs">
                  <strong className="font-display font-bold text-[var(--ink)]">
                    -35%
                  </strong>{' '}
                  <span className="text-[var(--mut)]">Shelf stockouts</span>
                </div>
                <button
                  onClick={() => onOpenSolution('space_planning')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] transition hover:translate-x-0.5"
                >
                  <span>Explore Space Planning</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ================================================================
            ROW 2 · RIGHT (7 COLS): GEO-INTELLIGENCE SPATIAL CATCHMENT ATLAS
            ================================================================ */}
        <div className="lg:col-span-7">
          <ScrollReveal delayMs={60}>
            <div
              id="chap-3"
              className="apple-glass flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-5 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="powered">Powered by Propheus</span>
                  <span className="font-mono text-[11px] font-medium text-[var(--mut)]">
                    Market Discovery
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                  Geo-Intelligence &amp; Catchment Atlas
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--sub)]">
                  Score prospective store sites using real-world mobility,
                  affluence density, competitor proximity, and sister-store
                  cannibalization modeling.
                </p>

                {/* Split Interactive Map Lattice + Live Site Scorecard */}
                <div className="bento-aura-blue mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--line)] p-4 sm:grid-cols-12 sm:p-5">
                  {/* Left 7 cols: 6-Zone Clickable Spatial Lattice */}
                  <div className="sm:col-span-7">
                    <div className="mb-2 flex items-center justify-between text-[10.5px] font-mono text-[var(--mut)]">
                      <span>SELECT MICRO-MARKET</span>
                      <span>3KM CATCHMENT</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {GEO_ZONES.map((zone, idx) => {
                        const active = idx === selectedGeoIdx;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setSelectedGeoIdx(idx)}
                            className={`rounded-xl border p-2.5 text-left transition ${
                              active
                                ? 'border-[#1756d7] bg-[#1756d7] text-white shadow-md'
                                : 'border-[var(--line)] bg-[var(--surface-solid)] text-[var(--ink)] hover:border-[#1756d7]/40'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[10px] font-mono">
                              <span
                                className={
                                  active ? 'text-[#ffc502]' : 'text-[var(--mut)]'
                                }
                              >
                                {zone.id}
                              </span>
                              <span className="font-bold">{zone.score}</span>
                            </div>
                            <div className="mt-1.5 truncate text-[11px] font-medium">
                              {zone.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right 5 cols: Live Site Telemetry Readout */}
                  <div className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-solid)] p-3.5 sm:col-span-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase text-[var(--accent-cyan)]">
                          {activeZone.verdict}
                        </span>
                        <span className="rounded bg-[#ffc502]/25 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                          {activeZone.payback}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-sm font-semibold text-[var(--ink)]">
                        {activeZone.name}
                      </div>

                      <div className="mt-3 space-y-2">
                        {(
                          [
                            ['Affluence', activeZone.affluence],
                            ['Footfall', activeZone.footfall],
                            ['Whitespace', activeZone.whitespace],
                          ] as const
                        ).map(([lbl, val]) => (
                          <div key={lbl}>
                            <div className="flex justify-between text-[10px] text-[var(--mut)]">
                              <span>{lbl}</span>
                              <span className="font-mono font-semibold text-[var(--ink)]">
                                {val}/100
                              </span>
                            </div>
                            <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                              <div
                                style={{ width: `${val}%` }}
                                className="h-full rounded-full bg-[#1756d7] transition-all duration-300"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ticket-perf mt-5 flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="flex items-center gap-5 text-xs">
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      +22%
                    </strong>{' '}
                    <span className="text-[var(--mut)]">New-store hit rate</span>
                  </span>
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      4×
                    </strong>{' '}
                    <span className="text-[var(--mut)]">Faster site screening</span>
                  </span>
                </div>
                <button
                  onClick={() => onOpenSolution('geo_intel')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] transition hover:translate-x-0.5"
                >
                  <span>Explore Geo-Atlas</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ================================================================
            ROW 3 · FULL-WIDTH (12 COLS): AI-ASSISTED SELLING STUDIO (FLAGSHIP 05)
            ================================================================ */}
        <div className="lg:col-span-12">
          <ScrollReveal>
            <div
              id="chap-4"
              className="apple-glass flex flex-col justify-between overflow-hidden rounded-[26px] p-5 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="bdg soon">Enterprise Demo</span>
                    <span className="font-mono text-[11px] font-medium text-[var(--mut)]">
                      Customer Experience · Flagship 05
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                    AI-Assisted Selling &amp; Conversational Commerce
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--sub)]">
                    Eliminate choice paralysis and return loops. A conversational retail
                    intelligence agent grounded in your catalogue, fit profiles, real-time inventory,
                    and cross-category merchandising rules.
                  </p>
                </div>

                {/* Live Conversational Simulation Deck */}
                <div className="flex-1 w-full max-w-lg rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4">
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-2.5 text-xs">
                    <span className="font-semibold text-[var(--ink)]">RetailOS Guided Agent</span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      Grounded In POS &amp; PIM
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3">
                      <div className="text-[10.5px] font-mono text-[var(--mut)]">Shopper Query:</div>
                      <p className="mt-0.5 text-xs text-[var(--sub)] italic">
                        &ldquo;I need a wrinkle-free navy suit for frequent 2-day business travel.&rdquo;
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#1756d7]/20 bg-[#1756d7]/6 p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--accent-cyan)]">Recommended SKU:</span>
                        <span className="font-mono text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">96% Size &amp; Fabric Match</span>
                      </div>
                      <div className="mt-1 font-display text-xs font-semibold text-[var(--ink)]">
                        Traveler Performance Wool-Stretch Suit (40R / 32W)
                      </div>
                      <div className="mt-1.5 flex items-center justify-between border-t border-[var(--line)] pt-1 text-[11px] text-[var(--sub)]">
                        <span>Bundle Recommendation:</span>
                        <span className="font-semibold text-amber-700 dark:text-amber-400">+18% AOV w/ Non-Iron Twill Shirt</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ticket-perf mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="flex items-center gap-5 text-xs">
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      +27%
                    </strong>{' '}
                    <span className="text-[var(--mut)]">Purchase confidence</span>
                  </span>
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      -22%
                    </strong>{' '}
                    <span className="text-[var(--mut)]">Fit &amp; size returns</span>
                  </span>
                  <span>
                    <strong className="font-display text-sm font-bold text-[var(--ink)]">
                      +18%
                    </strong>{' '}
                    <span className="text-[var(--mut)]">Cross-sell conversion</span>
                  </span>
                </div>

                <button
                  onClick={() => onOpenSolution('shopping_assistant')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] transition hover:translate-x-0.5"
                >
                  <span>Explore AI-Assisted Selling</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ================================================================
            ROW 4 · FULL-WIDTH (12 COLS): 3-LAYER RETAILOS ARCHITECTURE PIPELINE
            ================================================================ */}
        <div className="lg:col-span-12">
          <ScrollReveal>
            <div className="moar-navy-stage relative overflow-hidden rounded-[28px] border border-white/10 p-6 text-white shadow-xl sm:p-9">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-md">
                  <span className="moar-kicker-light">
                    Zero ERP Rip-and-Replace
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-white sm:text-[28px]">
                    Overlays Your Existing Stack in{' '}
                    <span className="serif-italic font-normal text-[#ffc502]">
                      4–8 Weeks.
                    </span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    Every workflow runs inside tenant-isolated VPC infrastructure
                    with MOAR retail operators governing output quality.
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
                      desc: 'Catalog, imagery, planogram & spatial models.',
                    },
                    {
                      step: 'LAYER 03',
                      icon: Users,
                      title: '200+ MOAR Operators',
                      desc: 'Human-in-the-loop QA & managed pilot delivery.',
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
        </div>
      </div>
    </section>
  );
}
