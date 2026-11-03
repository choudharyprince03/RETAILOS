'use client';

import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  Layers,
  MapPin,
  Image as ImageIcon,
  Bot,
  Sliders,
} from 'lucide-react';

export interface BusinessResult {
  id: string;
  metric: string;
  unit: string;
  accelerator: 'Space Planning' | 'Catalogue Intelligence' | 'Location Intelligence' | 'AI Product Imagery' | 'AI-Assisted Selling';
  shortLabel: string;
  outcome: string;
  tagColor: 'blue' | 'yellow' | 'cyan' | 'emerald' | 'purple';
  solId: string;
}

export const BUSINESS_RESULTS: BusinessResult[] = [
  {
    id: 'res-1',
    metric: '+11.4%',
    unit: 'GMROS Uplift',
    accelerator: 'Space Planning',
    shortLabel: 'Space',
    outcome: 'Sales per linear foot across high-density clusters',
    tagColor: 'blue',
    solId: 'space_planning',
  },
  {
    id: 'res-2',
    metric: '~90%',
    unit: 'Content Cost Cut',
    accelerator: 'AI Product Imagery',
    shortLabel: 'Imagery',
    outcome: 'Studio photography spend reduced to 48-hr batch turnaround',
    tagColor: 'yellow',
    solId: 'catalog_ai',
  },
  {
    id: 'res-3',
    metric: '10×',
    unit: 'Faster Onboarding',
    accelerator: 'Catalogue Intelligence',
    shortLabel: 'Catalogue',
    outcome: 'Zero-backlog supplier SKU ingestion & attribute tagging',
    tagColor: 'cyan',
    solId: 'ai_catalog_intel',
  },
  {
    id: 'res-4',
    metric: '+22%',
    unit: 'New-Store Hit Rate',
    accelerator: 'Location Intelligence',
    shortLabel: 'Location',
    outcome: 'Catchment scoring with 18-month capital payback velocity',
    tagColor: 'emerald',
    solId: 'geo_intel',
  },
  {
    id: 'res-5',
    metric: '-22%',
    unit: 'Fewer Size Returns',
    accelerator: 'AI-Assisted Selling',
    shortLabel: 'Selling',
    outcome: 'Guided conversational commerce & fabric/fit confidence',
    tagColor: 'purple',
    solId: 'shopping_assistant',
  },
  {
    id: 'res-6',
    metric: '-35%',
    unit: 'Shelf Stockouts',
    accelerator: 'Space Planning',
    shortLabel: 'Space',
    outcome: 'Dynamic cluster-specific facings and visual compliance',
    tagColor: 'blue',
    solId: 'space_planning',
  },
  {
    id: 'res-7',
    metric: '98.4%',
    unit: 'Attribute Fill Rate',
    accelerator: 'Catalogue Intelligence',
    shortLabel: 'Catalogue',
    outcome: 'Automated extraction across 20+ mandatory retail fields',
    tagColor: 'cyan',
    solId: 'ai_catalog_intel',
  },
  {
    id: 'res-8',
    metric: '+27%',
    unit: 'Purchase Confidence',
    accelerator: 'AI-Assisted Selling',
    shortLabel: 'Selling',
    outcome: 'Interactive guided journey to product and basket checkout',
    tagColor: 'purple',
    solId: 'shopping_assistant',
  },
  {
    id: 'res-9',
    metric: '3.1%',
    unit: 'Cannibalization Cap',
    accelerator: 'Location Intelligence',
    shortLabel: 'Location',
    outcome: 'Propheus spatial atlas protects existing store territory',
    tagColor: 'emerald',
    solId: 'geo_intel',
  },
  {
    id: 'res-10',
    metric: '48 hrs',
    unit: 'Batch Turnaround',
    accelerator: 'AI Product Imagery',
    shortLabel: 'Imagery',
    outcome: 'Multi-ratio lifestyle and on-model crops generated per SKU',
    tagColor: 'yellow',
    solId: 'catalog_ai',
  },
];

const ACCELERATOR_FILTERS = [
  'All',
  'Space Planning',
  'Catalogue Intelligence',
  'Location Intelligence',
  'AI Product Imagery',
  'AI-Assisted Selling',
] as const;

const ACCELERATOR_SECTIONS: Record<string, string> = {
  'Space Planning': 'space-planning',
  'Catalogue Intelligence': 'catalogue-intelligence',
  'Location Intelligence': 'location-intelligence',
  'AI Product Imagery': 'ai-product-imagery',
  'AI-Assisted Selling': 'ai-assisted-selling',
};

interface DynamicBusinessResultsStripProps {
  onSelectSolution?: (id: string) => void;
}

export default function DynamicBusinessResultsStrip({
  onSelectSolution,
}: DynamicBusinessResultsStripProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const filteredResults =
    selectedFilter === 'All'
      ? BUSINESS_RESULTS
      : BUSINESS_RESULTS.filter((r) => r.accelerator === selectedFilter);

  // Repeat items for seamless marquee animation
  const marqueeItems = [...filteredResults, ...filteredResults, ...filteredResults];

  const getTagStyles = (color: BusinessResult['tagColor']) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'yellow':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20';
      case 'cyan':
        return 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20';
      case 'emerald':
        return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20';
      case 'purple':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20';
      default:
        return 'bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-500/20';
    }
  };

  return (
    <section
      aria-label="Dynamic Business Results Strip"
      className="relative z-10 border-y border-[var(--line-2)] bg-[var(--bg-elevated)]/60 py-4.5 backdrop-blur-md sm:py-5.5"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        {/* Dynamic Telemetry Header Bar */}
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 sm:mb-4">
          <div className="flex items-center gap-2.5">
            {/* Pulsing Live Telemetry Indicator */}
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-display text-xs font-semibold tracking-wide uppercase text-[var(--accent-cyan)]">
              Live Telemetry
            </span>
            <span className="hidden h-3 w-px bg-[var(--line-2)] sm:inline-block" />
            <span className="hidden text-xs font-medium text-[var(--sub)] sm:inline">
              Verified Business Results from 5 Core Accelerators
            </span>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter business results by accelerator"
            className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar"
          >
            {ACCELERATOR_FILTERS.map((acc) => {
              const active = selectedFilter === acc;
              return (
                <button
                  key={acc}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(acc)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-[var(--accent-cyan)] text-white shadow-xs'
                      : 'text-[var(--mut)] hover:bg-[var(--surface-1)] hover:text-[var(--ink)]'
                  }`}
                >
                  {acc === 'All'
                    ? 'All Results'
                    : acc === 'Space Planning'
                    ? 'Space'
                    : acc === 'Catalogue Intelligence'
                    ? 'Catalogue'
                    : acc === 'Location Intelligence'
                    ? 'Location'
                    : acc === 'AI Product Imagery'
                    ? 'Imagery'
                    : 'AI Selling'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Continuous Marquee Track */}
        <div
          className="dpd-marquee-mask overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`dpd-marquee-left flex items-center gap-4 ${
              isPaused ? '[animation-play-state:paused]' : ''
            }`}
            style={{ animationDuration: '38s' }}
          >
            {marqueeItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                onClick={() => {
                  const sectionId = ACCELERATOR_SECTIONS[item.accelerator];
                  if (sectionId) {
                    window.dispatchEvent(
                      new CustomEvent('select-accelerator', { detail: sectionId })
                    );
                    const el = document.getElementById('flagship-accelerators');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                      return;
                    }
                  }
                  if (onSelectSolution) onSelectSolution(item.solId);
                }}
                className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[var(--line-2)] bg-[var(--glass-card)] px-4 py-2.5 shadow-xs transition hover:border-[var(--accent-cyan)] hover:shadow-md"
              >
                {/* Metric Hero Stat */}
                <div className="shrink-0">
                  <div className="font-display text-lg font-bold tracking-tight text-[var(--accent-cyan)] group-hover:scale-105 transition-transform">
                    {item.metric}
                  </div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--ink)]">
                    {item.unit}
                  </div>
                </div>

                {/* Vertical Divider */}
                <div className="h-7 w-px bg-[var(--line-2)]" />

                {/* Outcome & Accelerator Tag */}
                <div className="max-w-[210px] space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9.5px] font-semibold ${getTagStyles(
                        item.tagColor
                      )}`}
                    >
                      {item.accelerator}
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--mut)] opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <p className="line-clamp-1 text-[11px] leading-tight text-[var(--sub)]">
                    {item.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
