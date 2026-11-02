'use client';

import React from 'react';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import { PROOF_METRICS } from '@/data/retailos-data';
import { ArrowRight } from 'lucide-react';

export default function ProofMetricsStrip() {
  return (
    <section className="border-y border-[var(--line-2)] bg-[var(--bg-alt)]/70 py-14 sm:py-18">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-2)] pb-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="moar-kicker">Enterprise Validation</span>
              <h2 className="mt-2.5 font-display text-2xl font-semibold leading-[1.14] tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
                Proven Impact at{' '}
                <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                  Global Scale.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--sub)] sm:text-sm">
              Production telemetry across North America, Europe, and Asia-Pacific retail networks.
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Metric Cells Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
          {PROOF_METRICS.slice(0, 6).map(([val, lbl], idx) => (
            <ScrollReveal key={lbl} delayMs={idx * 40}>
              <div className="apple-glass flex h-full flex-col justify-between rounded-2xl p-5 text-center">
                <div className="font-display text-3xl font-bold tracking-tight text-[var(--accent-cyan)] sm:text-4xl">
                  {val}
                </div>
                <div className="mt-2 text-xs font-medium leading-snug text-[var(--sub)]">
                  {lbl}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/how-it-works#global-scale"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
          >
            <span>Inspect 5-hub delivery network &amp; architecture</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
