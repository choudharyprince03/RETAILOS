'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check, Copy } from 'lucide-react';
import SiteShell from './SiteShell';
import ReachOutForm, { enquiryKeyFor } from './ReachOutForm';
import { groupByKey } from '@/data/capability-groups';
import { MOAR_EMAIL } from '@/data/retailos-data';

const NEXT_STEPS = [
  'You send the form.',
  'A MOAR retail specialist reads it.',
  'We reply to you by email.',
] as const;

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MOAR_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is still a mailto link */
    }
  };
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${MOAR_EMAIL}`}
        className="link-draw break-all text-base font-semibold text-white"
      >
        {MOAR_EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/12 px-3 text-xs font-semibold text-white transition hover:bg-white/20"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#ffc502]" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function ContactView() {
  const params = useSearchParams();
  const type = params.get('type');
  const interest = groupByKey(params.get('interest'))?.title ?? null;

  return (
    <SiteShell currentPath="/contact">
      <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-10">
          {/* Intro */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[54px]">
              Reach out to <span className="mark">our team.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--sub)] sm:text-lg">
              Tell us what you are working on. Whether it is a pilot, a walkthrough or a
              question, it goes straight to a MOAR retail specialist.
            </p>
          </div>

          {/* Form: second on a phone so it sits right under the intro, right column on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className="card-elevated rounded-[24px] p-6 sm:p-9">
              {/* key: re-initialise when a different button sends the visitor here */}
              <ReachOutForm
                key={`${type}-${interest}`}
                initialKey={enquiryKeyFor(type)}
                interest={interest}
              />
            </div>
          </div>

          {/* What happens next */}
          <div className="moar-hero-stage rounded-2xl p-6 text-white sm:p-8 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
            <h2 className="font-display text-base font-semibold">What happens next</h2>
            <ol className="mt-4">
              {NEXT_STEPS.map((step, i) => (
                <li
                  key={step}
                  className="flex items-baseline gap-4 border-t border-white/20 py-3 text-sm text-white/90 last:border-b"
                >
                  <span className="font-mono text-xs font-bold text-[#ffc502]">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>

            <p className="mt-6 text-xs font-medium text-white/70">Prefer email?</p>
            <CopyEmail />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
