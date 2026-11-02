'use client';

import React from 'react';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import {
  Layers,
  Workflow,
  Sparkles,
  Globe2,
  Tag,
  Store,
  Truck,
  HeartHandshake,
  MapPin,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { DOMAINS, DOMAIN_ORDER, SOL, DomainKey } from '@/data/retailos-data';

interface DomainGridProps {
  onOpenConnect: (capId?: string | null, type?: string) => void;
}

const DOMAIN_SLUG_MAP: Record<DomainKey, string> = {
  merch: 'merchandising-planning',
  lifecycle: 'product-lifecycle',
  content: 'catalog-content',
  marketplace: 'marketplace-operations',
  pricing: 'pricing-promotions',
  storeops: 'store-operations',
  supply: 'supply-chain',
  cx: 'customer-experience',
  intel: 'retail-intelligence',
  ai: 'ai-automation',
};

const DOMAIN_ICONS: Record<DomainKey, React.ComponentType<{ className?: string }>> = {
  merch: Layers,
  lifecycle: Workflow,
  content: Sparkles,
  marketplace: Globe2,
  pricing: Tag,
  storeops: Store,
  supply: Truck,
  cx: HeartHandshake,
  intel: MapPin,
  ai: Bot,
};

// Minimalist outcome-led value lines (strictly derived from retailos-data.ts)
const DOMAIN_VALUE_PROPS: Record<DomainKey, string> = {
  merch: 'Protect gross margins with localized cluster planograms.',
  lifecycle: 'Compress sample-to-shelf delivery timelines by 40%.',
  content: 'Studio-grade imagery and SEO-ready pages in 48 hours.',
  marketplace: 'Automate multi-channel syndication without listing defects.',
  pricing: 'Dynamic localized pricing to maximize full-price sell-through.',
  storeops: 'Daily prioritized action feeds and planogram compliance.',
  supply: 'Isolate return root-causes to stop margin leaks.',
  cx: 'Interactive 3D and AR to increase basket confidence.',
  intel: 'Target high-performing store catchments with spatial data.',
  ai: 'Private retail copilots grounded in enterprise data.',
};

export default function DomainGrid({ onOpenConnect }: DomainGridProps) {
  return (
    <section id="domains" className="mx-auto max-w-[1240px] px-4 py-16 sm:px-8 sm:py-20">
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-2)] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="moar-kicker">10 Operating Domains</span>
            <h2 className="mt-2.5 font-display text-2xl font-semibold leading-[1.14] tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
              Complete Operational Coverage.{' '}
              <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                Zero Friction.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--sub)] sm:text-sm">
            Explore 26 productized capabilities spanning every link of modern retail operations.
          </p>
        </div>
      </ScrollReveal>

      {/* 10 Compact Domain Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {DOMAIN_ORDER.map((d, idx) => {
          const Icon = DOMAIN_ICONS[d];
          const count = SOL.filter((s) => s.domain === d).length;
          const slug = DOMAIN_SLUG_MAP[d];

          return (
            <ScrollReveal key={d} delayMs={idx * 35}>
              <Link
                href={`/capabilities#${slug}`}
                className="apple-glass group flex h-full flex-col justify-between rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-[#1756d7]/40 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-1)] text-[var(--accent-cyan)] transition group-hover:bg-[#1756d7] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[var(--surface-1)] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--mut)] group-hover:bg-[#1756d7]/10 group-hover:text-[var(--accent-cyan)]">
                      {count} {count === 1 ? 'module' : 'modules'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[15.5px] font-semibold text-[var(--ink)] group-hover:text-[var(--accent-cyan)] transition-colors">
                    {DOMAINS[d]}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--sub)] line-clamp-2">
                    {DOMAIN_VALUE_PROPS[d]}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1 text-[11.5px] font-semibold text-[var(--accent-cyan)] pt-3 border-t border-[var(--line)]">
                  <span>Explore domain</span>
                  <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
                </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>

      {/* One Clear Primary Section CTA */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/capabilities"
          className="btn-moar inline-flex items-center gap-2"
        >
          <span>Browse All 26 Capabilities in Detail</span>
          <span className="btn-moar-disc">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
