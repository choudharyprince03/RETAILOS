'use client';

import React, { useState, useEffect } from 'react';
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

interface FiveAcceleratorsShowcaseProps {
  onOpenSolution: (id: string) => void;
  onOpenRequest: (capId: string | null, type: string) => void;
}

export type AcceleratorKey =
  | 'space-planning'
  | 'catalogue-intelligence'
  | 'location-intelligence'
  | 'ai-product-imagery'
  | 'ai-assisted-selling';

interface AcceleratorTab {
  key: AcceleratorKey;
  solId: string;
  code: string;
  shortTitle: string;
  title: string;
  highlightMetric: string;
  badgeText: string;
  badgeClass: string;
  domainLabel: string;
  description: string;
  kpis: [string, string, string?][];
  ctaLabel: string;
}

const ACCELERATORS: AcceleratorTab[] = [
  {
    key: 'space-planning',
    solId: 'space_planning',
    code: '01',
    shortTitle: 'Space Planning',
    title: 'Space Planning & Planograms.',
    highlightMetric: '+11.4% GMROS.',
    badgeText: 'Client Pilot',
    badgeClass: 'pilot',
    domainLabel: 'MERCHANDISING & SPACE',
    description:
      'Generates cluster-specific bay and shelf planograms dynamically aligned to local store velocity, holding power, and automated photo compliance.',
    kpis: [
      ['+11.4%', 'Sales / Lin Ft', 'cyan'],
      ['-35%', 'Shelf Stockouts'],
      ['94%', 'Compliance', 'emerald'],
    ],
    ctaLabel: 'Scope Space Planning Pilot',
  },
  {
    key: 'catalogue-intelligence',
    solId: 'ai_catalog_intel',
    code: '02',
    shortTitle: 'Catalogue Intelligence',
    title: 'AI Catalogue Intelligence.',
    highlightMetric: '10× Faster Onboarding.',
    badgeText: 'Available Now',
    badgeClass: 'available',
    domainLabel: 'CATALOG & CONTENT',
    description:
      'Inspects product photos and raw vendor spreadsheets to populate 20+ mandatory attributes, map taxonomy, and guarantee zero channel rejections.',
    kpis: [
      ['98.4%', 'Attribute Fill Rate', 'cyan'],
      ['10×', 'Onboarding Speed'],
      ['<1%', 'Channel Rejection', 'emerald'],
    ],
    ctaLabel: 'Scope Catalogue Pilot',
  },
  {
    key: 'location-intelligence',
    solId: 'geo_intel',
    code: '03',
    shortTitle: 'Location Intelligence',
    title: 'Location Intelligence.',
    highlightMetric: '+22% Hit Rate.',
    badgeText: 'Powered by Propheus',
    badgeClass: 'propheus',
    domainLabel: 'RETAIL INTELLIGENCE',
    description:
      'Screens prospective mall and high-street locations against 3km catchment affluence, white-space density, and cannibalization thresholds.',
    kpis: [
      ['+22%', 'Store Hit Rate', 'cyan'],
      ['18 Mo', 'Payback Velocity'],
      ['3.1%', 'Cannibalization Cap', 'emerald'],
    ],
    ctaLabel: 'Scope Location Pilot',
  },
  {
    key: 'ai-product-imagery',
    solId: 'catalog_ai',
    code: '04',
    shortTitle: 'AI Product Imagery',
    title: 'AI Product Imagery Studio.',
    highlightMetric: '~90% Cost Cut.',
    badgeText: 'Available Now',
    badgeClass: 'available',
    domainLabel: 'CREATIVE & CONTENT',
    description:
      'Turns a single supplier packshot or mannequin flat-lay into on-model, lifestyle, and multi-ratio creative packs in 48 hours with human QA.',
    kpis: [
      ['~90%', 'Lower Shoot Cost', 'cyan'],
      ['48 hrs', 'Batch Turnaround'],
      ['4×', 'Formats / SKU', 'emerald'],
    ],
    ctaLabel: 'Scope Imagery Pilot',
  },
  {
    key: 'ai-assisted-selling',
    solId: 'shopping_assistant',
    code: '05',
    shortTitle: 'AI-Assisted Selling',
    title: 'AI-Assisted Selling.',
    highlightMetric: '-22% Return Loops.',
    badgeText: 'Enterprise Demo',
    badgeClass: 'soon',
    domainLabel: 'CUSTOMER EXPERIENCE',
    description:
      'Conversational intelligence agent grounded in your catalogue, fit profiles, and live store inventory to guide shoppers to the right purchase.',
    kpis: [
      ['+27%', 'Purchase Confidence', 'cyan'],
      ['-22%', 'Size Returns'],
      ['+18%', 'Cross-Sell AOV', 'emerald'],
    ],
    ctaLabel: 'Scope AI Selling Pilot',
  },
];

const GEO_ZONES = [
  {
    id: 'A3',
    name: 'University Quarter',
    score: 86,
    affluence: 79,
    footfall: 94,
    payback: '19 mos',
    verdict: 'Strong Fit',
  },
  {
    id: 'B1',
    name: 'West Mall Corridor',
    score: 71,
    affluence: 81,
    footfall: 76,
    payback: '25 mos',
    verdict: 'Cannibalizes #14',
  },
  {
    id: 'B2',
    name: 'East High-Street Core',
    score: 94,
    affluence: 96,
    footfall: 92,
    payback: '16 mos',
    verdict: 'Prime Flagship',
  },
];

export default function FiveAcceleratorsShowcase({
  onOpenSolution,
  onOpenRequest,
}: FiveAcceleratorsShowcaseProps) {
  const [activeTab, setActiveTab] = useState<AcceleratorKey>('space-planning');
  const [planoMode, setPlanoMode] = useState<'before' | 'after'>('after');
  const [catalogMode, setCatalogMode] = useState<'before' | 'after'>('after');
  const [selectedGeoIdx, setSelectedGeoIdx] = useState<number>(2);
  const [imageryRatio, setImageryRatio] = useState<'1:1' | '4:5' | '9:16' | '16:9'>('4:5');
  const [imageryMode, setImageryMode] = useState<'before' | 'after'>('after');

  // Support deep-linking or custom event dispatch from Hero / Dynamic Strip
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '') as AcceleratorKey;
      if (ACCELERATORS.some((a) => a.key === hash)) {
        setActiveTab(hash);
        const sectionEl = document.getElementById('flagship-accelerators');
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    const handleSelectEvent = (e: Event) => {
      const custom = e as CustomEvent<AcceleratorKey>;
      if (custom.detail && ACCELERATORS.some((a) => a.key === custom.detail)) {
        setActiveTab(custom.detail);
        const sectionEl = document.getElementById('flagship-accelerators');
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('select-accelerator', handleSelectEvent);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('select-accelerator', handleSelectEvent);
    };
  }, []);

  const current = ACCELERATORS.find((a) => a.key === activeTab) || ACCELERATORS[0];
  const activeZone = GEO_ZONES[selectedGeoIdx] || GEO_ZONES[2];

  return (
    <section
      id="flagship-accelerators"
      aria-label="Five Main RetailOS Accelerators"
      className="relative mx-auto max-w-[1240px] px-4 py-10 scroll-mt-24 sm:px-8 sm:py-14"
    >
      {/* Hidden anchor targets so #space-planning etc. remain valid DOM IDs */}
      <span id="space-planning" className="sr-only" />
      <span id="catalogue-intelligence" className="sr-only" />
      <span id="location-intelligence" className="sr-only" />
      <span id="ai-product-imagery" className="sr-only" />
      <span id="ai-assisted-selling" className="sr-only" />

      <ScrollReveal>
        {/* Compact Section Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--line-2)] pb-4 lg:flex-row lg:items-end">
          <div>
            <span className="moar-kicker">Flagship Accelerators</span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[36px]">
              Five Core Accelerators.{' '}
              <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                One Workspace.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[var(--sub)] sm:text-[13px]">
            Select any accelerator to simulate live workflows and inspect verified retail impact in place.
          </p>
        </div>

        {/* 5-Accelerator Unified Selector Rail */}
        <div
          role="tablist"
          aria-label="Select flagship accelerator"
          className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {ACCELERATORS.map((acc) => {
            const active = acc.key === activeTab;
            return (
              <button
                key={acc.key}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(acc.key)}
                className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-[#1756d7] bg-[#1756d7] text-white shadow-md'
                    : 'border-[var(--line-2)] bg-[var(--glass-card)] text-[var(--ink)] hover:border-[#1756d7]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      active ? 'text-[#ffc502]' : 'text-[var(--mut)]'
                    }`}
                  >
                    {acc.code}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      active
                        ? 'bg-white/15 text-white'
                        : 'bg-[var(--surface-1)] text-[var(--accent-cyan)]'
                    }`}
                  >
                    {acc.kpis[0][0]}
                  </span>
                </div>
                <div className="mt-2 font-display text-xs font-semibold sm:text-[13px] truncate">
                  {acc.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Unified Single-Card Interactive Workbench (Constant Height across all 5 tabs) */}
        <div className="apple-glass mt-4 overflow-hidden rounded-[26px] border border-[var(--line-2)] p-5 sm:p-7 lg:p-9">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            {/* LEFT 5 COLUMNS: Value Prop, KPIs & Actions */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`bdg ${current.badgeClass}`}>{current.badgeText}</span>
                <span className="font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                  ACCELERATOR {current.code} · {current.domainLabel}
                </span>
              </div>

              <div className="flex min-h-[76px] items-center lg:min-h-[108px]">
                <h3 className="font-display text-xl font-bold leading-[1.15] tracking-tight text-[var(--ink)] sm:text-2xl lg:text-[30px]">
                  {current.title}{' '}
                  <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                    {current.highlightMetric}
                  </span>
                </h3>
              </div>

              <div className="flex min-h-[60px] items-center">
                <p className="line-clamp-3 text-xs leading-relaxed text-[var(--sub)] sm:text-sm">
                  {current.description}
                </p>
              </div>

              {/* 3 KPI Boxes */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {current.kpis.map(([val, lbl, tone]) => (
                  <div
                    key={lbl}
                    className="rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-2.5 text-center"
                  >
                    <div
                      className={`font-display text-base font-bold sm:text-lg ${
                        tone === 'cyan'
                          ? 'text-[var(--accent-cyan)]'
                          : tone === 'emerald'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-[var(--ink)]'
                      }`}
                    >
                      {val}
                    </div>
                    <div className="text-[10px] font-medium text-[var(--mut)]">{lbl}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons (Locked single row on sm+) */}
              <div className="flex flex-wrap items-center gap-3 pt-2 sm:flex-nowrap">
                <button
                  onClick={() => onOpenRequest(current.solId, 'pilot')}
                  className="btn-moar-gold shrink-0 whitespace-nowrap"
                >
                  <span>{current.ctaLabel}</span>
                  <span className="btn-moar-gold-disc">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                <button
                  onClick={() => onOpenSolution(current.solId)}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-1 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
                >
                  <span>Inspect Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Interactive Simulation Studio (Constant Fixed Height across all 5 tabs) */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 grid-rows-1 rounded-2xl border border-[var(--line-2)] bg-[var(--surface-1)] p-4 sm:p-5 shadow-xs">
                {/* 01. SPACE PLANNING WORKBENCH */}
                <div
                  aria-hidden={activeTab !== 'space-planning'}
                  className={`col-start-1 row-start-1 flex h-full flex-col justify-between transition-opacity duration-200 ${
                    activeTab === 'space-planning'
                      ? 'visible opacity-100 z-10'
                      : 'invisible opacity-0 pointer-events-none select-none'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-2)] pb-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      Cluster Bay Simulation · Urban A4
                    </span>
                    <div className="inline-flex rounded-full border border-[var(--line-2)] bg-[var(--surface-solid)] p-0.5">
                      <button
                        onClick={() => setPlanoMode('before')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          planoMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        National Baseline
                      </button>
                      <button
                        onClick={() => setPlanoMode('after')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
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
                    <div className="my-auto mt-3 rounded-xl border border-dashed border-rose-400/40 bg-[var(--surface-solid)] p-4 text-xs">
                      <div className="flex items-center justify-between font-semibold text-rose-600">
                        <span className="inline-flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Static National Layout
                        </span>
                        <span className="font-mono text-[10.5px] text-[var(--mut)]">
                          61% GMROS EFFICIENCY
                        </span>
                      </div>
                      <p className="mt-2.5 leading-relaxed text-[var(--sub)]">
                        Top-selling SKUs capped at 2 facings, causing mid-shift stockouts while slow movers occupy prime eye-level space.
                      </p>
                    </div>
                  ) : (
                    <div className="my-auto mt-3 space-y-2.5">
                      <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="font-semibold text-[var(--ink)]">
                            Shelf 01 · Eye-Level Velocity
                          </span>
                          <span className="font-semibold text-[var(--accent-cyan)]">
                            +18% GMROS · 6 Facings
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-6 gap-1.5">
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div
                              key={n}
                              className="flex h-8 items-center justify-center rounded bg-[#1756d7] text-[10px] font-semibold text-white"
                            >
                              SKU {n}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="font-semibold text-[var(--ink)]">
                            Shelf 02 · Basket Cross-Sell
                          </span>
                          <span className="font-semibold text-amber-700 dark:text-amber-400">
                            Regimen Alignment · 5 Facings
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-5 gap-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <div
                              key={n}
                              className="flex h-8 items-center justify-center rounded bg-[#ffc502] text-[10px] font-semibold text-[#121B36]"
                            >
                              Regimen {n}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 02. CATALOGUE INTELLIGENCE WORKBENCH */}
                <div
                  aria-hidden={activeTab !== 'catalogue-intelligence'}
                  className={`col-start-1 row-start-1 flex h-full flex-col justify-between transition-opacity duration-200 ${
                    activeTab === 'catalogue-intelligence'
                      ? 'visible opacity-100 z-10'
                      : 'invisible opacity-0 pointer-events-none select-none'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-2)] pb-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      SKU Extraction Engine · MR-409
                    </span>
                    <div className="inline-flex rounded-full border border-[var(--line-2)] bg-[var(--surface-solid)] p-0.5">
                      <button
                        onClick={() => setCatalogMode('before')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          catalogMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        Raw Vendor File
                      </button>
                      <button
                        onClick={() => setCatalogMode('after')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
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
                    <div className="my-auto mt-3 rounded-xl border border-dashed border-rose-400/40 bg-[var(--surface-solid)] p-4 text-xs">
                      <div className="flex items-center justify-between font-semibold text-rose-600">
                        <span className="inline-flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Unstructured Supplier Sheet
                        </span>
                        <span className="font-mono text-[10.5px] text-[var(--mut)]">
                          12-DAY BACKLOG
                        </span>
                      </div>
                      <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-[var(--sub)]">
                        [ERROR] Missing mandatory taxonomy: sleeve_length, care_code, gtin14. Rejected by 2 channels.
                      </p>
                    </div>
                  ) : (
                    <div className="my-auto mt-3 space-y-2">
                      {[
                        ['Collar & Fit', 'Mandarin Collar · Tailored Relaxed Fit', '99%'],
                        ['Fabric & Weave', '55% European Linen / 45% Organic Cotton', '98%'],
                        ['Taxonomy Code', 'Apparel > Men > Shirts > Casual Linen', '100%'],
                        ['Syndication', 'Amazon · Shopify · Myntra · Ajio', 'Ready'],
                      ].map(([field, val, conf]) => (
                        <div
                          key={field}
                          className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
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

                {/* 03. LOCATION INTELLIGENCE WORKBENCH */}
                <div
                  aria-hidden={activeTab !== 'location-intelligence'}
                  className={`col-start-1 row-start-1 flex h-full flex-col justify-between transition-opacity duration-200 ${
                    activeTab === 'location-intelligence'
                      ? 'visible opacity-100 z-10'
                      : 'invisible opacity-0 pointer-events-none select-none'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      Propheus Spatial Catchment Engine
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      Live Telemetry
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {GEO_ZONES.map((z, idx) => {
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
                          <div className="mt-0.5 font-display text-xs font-semibold text-[var(--ink)] truncate">
                            {z.name}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] font-bold text-[var(--accent-cyan)]">
                            Score {z.score}/100
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex flex-col items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3 sm:grid sm:grid-cols-12">
                    <div className="flex items-center justify-center sm:col-span-4">
                      <svg viewBox="0 0 120 120" className="h-20 w-20">
                        <circle cx="60" cy="60" r="50" fill="rgba(23,86,215,0.06)" stroke="rgba(23,86,215,0.22)" strokeDasharray="3 3" />
                        <circle cx="60" cy="60" r="32" fill="rgba(23,86,215,0.12)" stroke="rgba(23,86,215,0.35)" />
                        <circle cx="60" cy="60" r="14" fill="rgba(255,197,2,0.3)" stroke="#ffc502" strokeWidth="1.5" />
                        <circle cx="60" cy="60" r="4.5" fill="#1756d7" />
                        <circle cx="82" cy="40" r="3.5" fill="#10b981" />
                      </svg>
                    </div>
                    <div className="w-full space-y-1.5 text-xs sm:col-span-8">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[var(--ink)]">{activeZone.name}</span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          {activeZone.verdict}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
                        <div>
                          <span className="text-[var(--mut)]">Affluence: </span>
                          <strong className="text-[var(--ink)]">{activeZone.affluence}%</strong>
                        </div>
                        <div>
                          <span className="text-[var(--mut)]">Footfall: </span>
                          <strong className="text-[var(--ink)]">{activeZone.footfall}%</strong>
                        </div>
                        <div>
                          <span className="text-[var(--mut)]">Payback: </span>
                          <strong className="text-[var(--ink)]">{activeZone.payback}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 04. AI PRODUCT IMAGERY WORKBENCH */}
                <div
                  aria-hidden={activeTab !== 'ai-product-imagery'}
                  className={`col-start-1 row-start-1 flex h-full flex-col justify-between transition-opacity duration-200 ${
                    activeTab === 'ai-product-imagery'
                      ? 'visible opacity-100 z-10'
                      : 'invisible opacity-0 pointer-events-none select-none'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-2)] pb-2.5">
                    <div className="inline-flex rounded-full border border-[var(--line-2)] bg-[var(--surface-solid)] p-0.5">
                      <button
                        onClick={() => setImageryMode('before')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          imageryMode === 'before'
                            ? 'bg-[#1a2953] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        Physical Shoot
                      </button>
                      <button
                        onClick={() => setImageryMode('after')}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          imageryMode === 'after'
                            ? 'bg-[#1756d7] text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        AI Light-Table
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
                          className={`rounded px-2 py-0.5 font-mono text-[10.5px] font-semibold transition ${
                            imageryRatio === r
                              ? 'bg-[#ffc502] text-[#121B36]'
                              : 'border border-[var(--line)] bg-[var(--surface-solid)] text-[var(--sub)]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {imageryMode === 'before' ? (
                    <div className="my-auto mt-3 rounded-xl border border-dashed border-rose-400/40 bg-[var(--surface-solid)] p-4 text-xs">
                      <div className="flex items-center justify-between font-semibold text-rose-600">
                        <span>Physical Photography Bottleneck</span>
                        <span className="font-mono text-[10.5px] text-[var(--mut)]">
                          3–5 WEEKS LEAD TIME
                        </span>
                      </div>
                      <p className="mt-2.5 leading-relaxed text-[var(--sub)]">
                        $180–$450 per SKU shoot cost with single model and manual retouching queues.
                      </p>
                    </div>
                  ) : (
                    <div className="my-auto mt-3 flex flex-col items-center gap-3 sm:grid sm:grid-cols-12">
                      <div className="w-full rounded-xl border border-dashed border-[var(--line-2)] bg-[var(--bg-elevated)] p-3 text-center sm:col-span-5">
                        <div className="font-mono text-[10px] text-[var(--mut)]">Input Cutout</div>
                        <div className="my-1.5 flex h-16 items-center justify-center">
                          <svg viewBox="0 0 64 64" className="h-11 w-11 text-[var(--mut)]" fill="none">
                            <path
                              d="M22 12L32 17L42 12L54 20L49 30L43 27V52H21V27L15 30L10 20L22 12Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeDasharray="3 3"
                            />
                          </svg>
                        </div>
                        <div className="text-[11px] font-medium text-[var(--sub)]">1 Supplier Packshot</div>
                      </div>

                      <div className="flex flex-col items-center justify-center sm:col-span-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ffc502] text-[#121B36]">
                          <Sparkles className="h-3.5 w-3.5" />
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] font-bold text-[var(--accent-cyan)]">
                          48h
                        </span>
                      </div>

                      <div className="w-full space-y-2 sm:col-span-5">
                        <div className="rounded-xl border border-[#1756d7]/20 bg-[#1756d7]/8 p-2.5">
                          <div className="font-display text-xs font-semibold text-[var(--ink)]">
                            Editorial Campaign ({imageryRatio})
                          </div>
                          <div className="text-[11px] text-[var(--sub)]">
                            On-model drape &amp; studio lighting
                          </div>
                        </div>
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/8 p-2.5">
                          <div className="font-display text-xs font-semibold text-[var(--ink)]">
                            Multi-Channel Ready
                          </div>
                          <div className="text-[11px] text-[var(--sub)]">
                            Amazon, Shopify &amp; social crops
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 05. AI-ASSISTED SELLING WORKBENCH */}
                <div
                  aria-hidden={activeTab !== 'ai-assisted-selling'}
                  className={`col-start-1 row-start-1 flex h-full flex-col justify-between transition-opacity duration-200 ${
                    activeTab === 'ai-assisted-selling'
                      ? 'visible opacity-100 z-10'
                      : 'invisible opacity-0 pointer-events-none select-none'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                      Guided Commerce Agent · Live POS Grounding
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      Grounded In Inventory
                    </span>
                  </div>

                  <div className="my-auto mt-3 space-y-2.5">
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-3">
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

                    <div className="rounded-xl border border-[#1756d7]/20 bg-[#1756d7]/6 p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--accent-cyan)]">
                          RetailOS Recommendation
                        </span>
                        <span className="font-mono text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
                          96% Fit &amp; Climate Match
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-display text-xs font-semibold text-[var(--ink)] sm:text-sm">
                            Riviera Deconstructed Italian Linen Blazer · Navy
                          </div>
                          <div className="text-[11px] text-[var(--sub)]">
                            240 GSM Breathable Linen · True to Size 40R
                          </div>
                        </div>
                        <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          In Stock
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-[var(--line)] pt-1.5 text-[11px]">
                        <span className="text-[var(--mut)]">Dynamic Cross-Sell:</span>
                        <span className="font-semibold text-amber-700 dark:text-amber-400">
                          +18% Bundle Lift with Mercer Chinos
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Docked 3-Layer Integration Bar inside the same card */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-2)] pt-4 text-xs">
            <div className="flex flex-wrap items-center gap-3 text-[var(--sub)]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                <Database className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                Zero ERP Rip-and-Replace:
              </span>
              <span className="inline-flex items-center gap-1">
                <span>1. Your ERP/PIM/POS</span>
                <span className="text-[var(--mut)]">→</span>
                <Cpu className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>2. RetailOS + Propheus AI</span>
                <span className="text-[var(--mut)]">→</span>
                <Users className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>3. 200+ MOAR Operators</span>
              </span>
            </div>

            <button
              onClick={() => onOpenRequest(null, 'pilot')}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cyan)] hover:underline"
            >
              <span>Overlays your stack in 4–8 weeks</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
