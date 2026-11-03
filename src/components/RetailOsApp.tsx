'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { StageKey, byId } from '@/data/retailos-data';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import HeroShowcase from './HeroShowcase';
import ValueChainDial from './ValueChainDial';
import DomainGrid from './DomainGrid';
import FlagshipScrollChapters from './FlagshipScrollChapters';
import ProofMetricsStrip from './ProofMetricsStrip';
import PilotLaunchpad from './PilotLaunchpad';
import SolutionDetailView from './SolutionDetailView';
import EnquiryModal from './EnquiryModal';
import CommandPalette, { PaletteAction } from './CommandPalette';
import { subscribeScroll } from './ScrollReveal';
import { ArrowUp } from 'lucide-react';

const MARQUEE_ROW_1 = [
  'Luxury Department Store · GCC',
  'Fortune 500 Auto Parts',
  'Global QSR & Foodservice',
  'Omnichannel Fashion & Apparel',
  'Aviation Ground Handling',
  'Specialty Grocery & Convenience',
  'Consumer Electronics Retail',
  'Home & Lifestyle Chains',
];

const MARQUEE_ROW_2 = [
  'Bengaluru Operator Hub',
  'Dallas Advisory Hub',
  'Hyderabad AI Studio',
  'Chennai Merchandising Ops',
  'Manila Global Delivery',
  'Propheus Digital Atlas Partner',
  '8M+ Managed Retail SKUs',
  '3,500+ Enabled Stores',
];

export default function RetailOsApp() {
  const router = useRouter();
  const [selectedSolId, setSelectedSolId] = useState<string | null>(null);
  const [theme, setTheme] = useState<'slate' | 'daylight'>('daylight');

  // Header chrome: condensed state, page progress
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [onHeroSky, setOnHeroSky] = useState<boolean>(true);
  const [showTop, setShowTop] = useState<boolean>(false);
  const progressRef = useRef<HTMLSpanElement | null>(null);

  // ⌘K command palette
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);

  // Enquiry modal state
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalCapId, setModalCapId] = useState<string | null>(null);
  const [modalReqType, setModalReqType] = useState<string>('general');

  // Sync theme with query param & localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qTheme = params.get('theme') as 'slate' | 'daylight' | null;
    const saved = qTheme || (localStorage.getItem('moar_theme') as 'slate' | 'daylight' | null);
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'slate' ? 'daylight' : 'slate';
      localStorage.setItem('moar_theme', next);
      document.documentElement.setAttribute('data-theme', next);
      return next;
    });
  };

  // Keyboard shortcut: ⌘K or Ctrl+K opens command palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Shared scroll loop: progress bar, condensed header, hero-sky detection
  useEffect(() => {
    return subscribeScroll(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.setProperty('--p', String(max > 0 ? Math.min(1, y / max) : 0));
      }
      setScrolled(y > 28);
      setOnHeroSky(!selectedSolId && y < 560);
      setShowTop(y > 1000);
      return false;
    });
  }, [selectedSolId]);

  const openSol = (id: string) => {
    setSelectedSolId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openRequest = (capId: string | null = null, type: string = 'general') => {
    setModalCapId(capId);
    setModalReqType(type || 'general');
    setModalOpen(true);
  };

  const handlePalette = (action: PaletteAction) => {
    if (action.type === 'solution') {
      openSol(action.id);
    } else if (action.type === 'section') {
      if (action.id === 'valuechain') {
        const el = document.getElementById('value-chain-dial');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/how-it-works#value-chain');
        }
      } else if (action.id === 'proofSec') {
        router.push('/how-it-works#global-scale');
      } else if (action.id === 'explorerSec') {
        router.push('/capabilities');
      } else {
        const el = document.getElementById(action.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.type === 'request') {
      openRequest(null, action.kind);
    } else if (action.type === 'theme') {
      toggleTheme();
    }
  };

  const currentDetailSolution = selectedSolId ? byId(selectedSolId) : null;

  return (
    <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink)] transition-colors">
      {/* Top-of-viewport subtle reading progress line */}
      {!currentDetailSolution && (
        <span ref={progressRef} className="nav-progress" aria-hidden="true" />
      )}

      {/* Progressive Scroll-Blur Veils */}
      <div className="scroll-blur-top" data-active={scrolled} aria-hidden="true" />
      <div className="scroll-blur-bottom" data-active={scrolled} aria-hidden="true" />

      {/* Shared Site Header */}
      <SiteHeader
        currentPath="/"
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenConnect={openRequest}
        theme={theme}
        onToggleTheme={toggleTheme}
        onHeroSky={onHeroSky && !currentDetailSolution}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onAction={handlePalette}
      />

      {/* Same-Site Lead / Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        capId={modalCapId}
        reqType={modalReqType}
        onClose={() => setModalOpen(false)}
      />

      {/* VIEW 1: DEDICATED SOLUTION DETAIL VIEW (IF OPENED FROM HERO/STUDIOS) */}
      {currentDetailSolution && (
        <SolutionDetailView
          solution={currentDetailSolution}
          onBack={() => setSelectedSolId(null)}
          onSelectSolution={(id) => openSol(id)}
          onOpenRequest={(capId, type) => openRequest(capId, type)}
        />
      )}

      {/* VIEW 2: STREAMLINED SHORTER LANDING PAGE ("THE BRIEF") */}
      {!currentDetailSolution && (
        <main className="relative z-10">
          {/* 1. HERO SHOWCASE PAVILION & LIVE 4-LENS WORKBENCH */}
          <HeroShowcase
            onSelectSolution={(id) => openSol(id)}
            onSelectStage={() => {}}
            onScrollTo={(id) => {
              if (id === 'explorerSec' || id === 'capabilities') {
                router.push('/capabilities');
              } else {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            onOpenRequest={(capId, type) => openRequest(capId, type)}
          />

          {/* 2. ARCHITECTURAL RETAIL VERTICAL & OPERATOR HUB TICKER TAPE */}
          <section
            aria-label="Retail verticals and global delivery footprint"
            className="mt-8 overflow-hidden border-y border-[var(--line-2)] bg-[var(--bg-elevated)]/50 py-3 sm:mt-10"
          >
            <div className="dpd-marquee-mask mx-auto max-w-[1380px] overflow-hidden">
              <div className="dpd-marquee-left items-center gap-8">
                {[...MARQUEE_ROW_1, ...MARQUEE_ROW_2, ...MARQUEE_ROW_1].map(
                  (item, idx) => (
                    <div
                      key={`ticker-${idx}`}
                      className="inline-flex items-center gap-8 text-xs font-medium tracking-wide text-[var(--sub)]"
                    >
                      <span className="whitespace-nowrap font-mono text-[11px] font-semibold text-[var(--ink)]">
                        {item}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[var(--mut)] opacity-40"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </section>

          {/* 3. PLAYABLE 9-STAGE SEMI-CIRCULAR VALUE CHAIN DIAL */}
          <ValueChainDial onOpenConnect={openRequest} />

          {/* 4. COMPACT 10-DOMAIN OPERATING GRID (DEEP LINKS TO /capabilities#[domain]) */}
          <DomainGrid onOpenConnect={openRequest} />

          {/* 5. FOUR FLAGSHIP INTERACTIVE STUDIOS (COMPACT TEASER) */}
          <FlagshipScrollChapters
            onOpenSolution={(id) => openSol(id)}
            onOpenRequest={(capId, type) => openRequest(capId, type)}
          />

          {/* 5. PROOF METRICS STRIP (ENTERPRISE VALIDATION) */}
          <ProofMetricsStrip />

          {/* 6. PILOT LAUNCHPAD (VALIDATE IN 4–8 WEEKS) */}
          <PilotLaunchpad onOpenConnect={openRequest} />
        </main>
      )}

      {/* 7. ARCHITECTURAL FOOTER */}
      <SiteFooter onOpenConnect={openRequest} />

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`apple-nav-pill fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full text-[var(--sub)] transition-all duration-500 hover:-translate-y-0.5 hover:text-[var(--ink)] ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
