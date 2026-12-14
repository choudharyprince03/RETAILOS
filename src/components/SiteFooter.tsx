'use client';

import React from 'react';
import Link from 'next/link';
import { CAPABILITY_GROUPS } from '@/data/capability-groups';

interface SiteFooterProps {
  onOpenConnect: (capId?: string | null, type?: string) => void;
}

const heading =
  'font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ffc502]';
const link =
  'inline-block text-left transition-all duration-200 hover:translate-x-1 hover:text-white';

export default function SiteFooter({ onOpenConnect }: SiteFooterProps) {
  return (
    <footer className="relative z-10 bg-[#0A1126] text-white shadow-[0_-20px_50px_-20px_rgba(10,17,38,0.28)]">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-8 rounded-3xl bg-white/[0.04] p-6 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.45)] sm:gap-10 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="group inline-flex items-center gap-3">
              <Link href="/" aria-label="MOAR RetailOS home">
                <img
                  src="/moar-logo-white.png"
                  alt="MOAR."
                  className="h-5 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </Link>
              <Link href="/" aria-label="MOAR RetailOS home" className="inline-flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffc502]" aria-hidden="true" />
                <span className="font-display text-base font-semibold text-[#ffc502]">
                  RetailOS
                </span>
              </Link>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
              AI software and retail specialists, working on your data.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-8 lg:col-span-7">
            <div>
              <div className={heading}>Explore</div>
              <ul className="mt-3.5 space-y-2.5 text-xs leading-snug text-white/75">
                <li>
                  <Link href="/" className={link}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/capabilities" className={link}>
                    Capabilities
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className={link}>
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className={heading}>Capabilities</div>
              <ul className="mt-3.5 space-y-2.5 text-xs leading-snug text-white/75">
                {CAPABILITY_GROUPS.map((g) => (
                  <li key={g.key}>
                    <Link href={`/capabilities#${g.key}`} className={link}>
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 border-t border-white/10 pt-6 sm:col-span-1 sm:border-0 sm:pt-0">
              <div className={heading}>Get started</div>
              <ul className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs leading-snug text-white/75 sm:block sm:space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenConnect(null, 'general')}
                    className={link}
                  >
                    Contact us
                  </button>
                </li>
                <li>
                  <span className="text-white/45">moaradvisory.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-white/50 sm:pt-8 sm:text-left">
          © {new Date().getFullYear()} MOAR Advisory. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
