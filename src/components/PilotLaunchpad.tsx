'use client';

import React from 'react';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';

interface PilotLaunchpadProps {
  onOpenConnect: (capId?: string | null, type?: string) => void;
}

export default function PilotLaunchpad({ onOpenConnect }: PilotLaunchpadProps) {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-8 sm:py-24">
      <ScrollReveal>
        <div className="moar-hero-stage relative overflow-hidden rounded-[28px] border border-white/10 p-6 text-white shadow-2xl sm:rounded-[34px] sm:p-12">
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left 7 Cols: Pitch & CTAs */}
            <div className="lg:col-span-7">
              <span className="moar-kicker-light">
                Production Pilot Launchpad
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-[42px]">
                Validate on Live SKUs in{' '}
                <span className="serif-italic font-normal text-[#ffc502]">
                  4–8 Weeks.
                </span>
              </h2>
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Select one retail bottleneck and test measured before/after results with MOAR specialists.
              </p>
              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => onOpenConnect(null, 'workshop')}
                  className="btn-moar-gold w-full sm:w-auto"
                >
                  <span>Book an Operator Workshop</span>
                  <span className="btn-moar-gold-disc">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
                <Link
                  href="/how-it-works#operating-model"
                  className="inline-flex h-[46px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-[13.5px] font-medium text-white backdrop-blur-sm transition hover:bg-white/18"
                >
                  <span>See How We Deliver</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: 4-Milestone Pilot Boarding Ticket */}
            <div className="rounded-2xl border border-white/16 bg-[#0C1633]/80 p-5 backdrop-blur-md lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/12 pb-3 text-[10.5px] font-mono">
                <span className="font-semibold text-[#ffc502]">
                  SCOPED PILOT BLUEPRINT
                </span>
                <span className="text-white/60">4–8 WEEKS</span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  [
                    'WK 1–2',
                    'SKU & Store Baseline Audit',
                    'Ingest sample catalog or store cohort inside isolated VPC.',
                  ],
                  [
                    'WK 3–4',
                    'Studio & Taxonomy Calibration',
                    'Lock brand visual guardrails, schema & cluster logic.',
                  ],
                  [
                    'WK 5–6',
                    'Operator-in-the-Loop Execution',
                    'MOAR specialists QA & publish pilot batch to live channels.',
                  ],
                  [
                    'WK 7–8',
                    'Executive P&L & Scale Readout',
                    'Measured cost, speed & conversion lift vs. control group.',
                  ],
                ].map(([wk, title, desc]) => (
                  <div key={wk} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 rounded bg-[#1756d7] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {wk}
                    </span>
                    <div>
                      <div className="font-display text-xs font-semibold text-white sm:text-[13px]">
                        {title}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-snug text-white/68">
                        {desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
