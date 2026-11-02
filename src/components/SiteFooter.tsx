'use client';

import React from 'react';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import { SOL } from '@/data/retailos-data';

interface SiteFooterProps {
  onOpenConnect: (capId?: string | null, type?: string) => void;
}

export default function SiteFooter({ onOpenConnect }: SiteFooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0A1126] text-white">
      {/* Top 5-Hub Global Operations Ticker Bar */}
      <div className="border-b border-white/10 bg-[#0E1836]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-[11px] font-mono text-white/75 sm:px-8">
          <span className="font-semibold text-[#ffc502]">
            GLOBAL DELIVERY CENTERS //
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>DALLAS · US</span>
            <span>BENGALURU · IN</span>
            <span>HYDERABAD · IN</span>
            <span>CHENNAI · IN</span>
            <span>MANILA · PH</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 pt-14 pb-10 sm:px-8">
        {/* Brand Lockup Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-9">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/moar-logo-white.png"
              alt="MOAR."
              className="h-6 w-auto object-contain"
            />
            <span className="h-4 w-px bg-white/20" aria-hidden="true" />
            <span className="font-display text-base font-semibold text-[#ffc502]">
              RetailOS
            </span>
          </Link>
          <p className="text-xs text-white/60">
            Advisory, AI &amp; Operator Execution Across the Retail Value Chain
          </p>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-2 gap-8 border-b border-white/10 py-11 sm:grid-cols-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3.5 py-1.5 text-xs text-white/90">
              <Shield className="h-3.5 w-3.5 text-[#ffc502]" />
              <span>VPC &amp; Tenant-Isolated AI</span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/55">
              Zero cross-tenant model training. Built for enterprise retail security and operator governance.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ffc502]">
              Flagship Studios
            </div>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/70">
              <li>
                <Link
                  href="/capabilities#catalog_ai"
                  className="transition hover:text-white"
                >
                  AI Product Imagery Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities#ai_catalog_intel"
                  className="transition hover:text-white"
                >
                  AI Catalog Intelligence
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities#space_planning"
                  className="transition hover:text-white"
                >
                  Space Planning &amp; Planograms
                </Link>
              </li>
              <li>
                <Link
                  href="/capabilities#geo_intel"
                  className="transition hover:text-white"
                >
                  Geo-Intelligence (Propheus)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ffc502]">
              Architecture
            </div>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/70">
              <li>
                <Link href="/capabilities" className="transition hover:text-white">
                  All {SOL.length} Capabilities
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#operating-model" className="transition hover:text-white">
                  The MOAR Operating Model
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#value-chain" className="transition hover:text-white">
                  9-Stage Value Chain
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#global-scale" className="transition hover:text-white">
                  Global Scale &amp; Delivery Hubs
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#faq" className="transition hover:text-white">
                  Executive Briefing Q&amp;A
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ffc502]">
              Engage
            </div>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConnect(null, 'workshop')}
                  className="transition hover:text-white text-left"
                >
                  Book an Operator Workshop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConnect(null, 'pilot')}
                  className="transition hover:text-white text-left"
                >
                  Scope a 4–8 Week Pilot
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConnect(null, 'general')}
                  className="transition hover:text-white text-left"
                >
                  Connect with MOAR Team
                </button>
              </li>
              <li>
                <span className="text-white/45">moaradvisory.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-xs text-white/50 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} MOAR Advisory. All Rights Reserved.
          </span>
          <span>MOAR RetailOS v0.0.0.1 · Operating Infrastructure for Modern Retail</span>
        </div>
      </div>
    </footer>
  );
}
