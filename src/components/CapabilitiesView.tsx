'use client';

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  SOL,
  STAGES,
  ROLES,
  ROLE_RECS,
  OUT,
  DOMAINS,
  DOMAIN_ORDER,
  FUTURE,
  BADGES,
  BUILD_LABEL,
  DomainKey,
  StageKey,
  RoleKey,
  OutcomeKey,
  Solution,
  ctaFor,
} from '@/data/retailos-data';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import SolutionDetailView from './SolutionDetailView';
import CommandPalette, { PaletteAction } from './CommandPalette';
import EnquiryModal from './EnquiryModal';
import ScrollReveal from './ScrollReveal';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Check,
  ArrowRight,
  ArrowUpRight,
  ChevronUp,
  Info,
  Clock,
  Layers,
  Sparkles,
} from 'lucide-react';

// Domain slug map for deep links: both slug and domain key supported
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

export default function CapabilitiesView() {
  const searchParams = useSearchParams();
  const initialStage = searchParams.get('stage') as StageKey | null;

  const [theme, setTheme] = useState<'slate' | 'daylight'>('daylight');
  const [selectedSolId, setSelectedSolId] = useState<string | null>(null);

  // Filters
  const [q, setQ] = useState<string>('');
  const [stage, setStage] = useState<StageKey | null>(initialStage);
  const [role, setRole] = useState<RoleKey | ''>('');
  const [outcome, setOutcome] = useState<OutcomeKey | ''>('');
  const [build, setBuild] = useState<'ai' | 'moar' | 'partner' | ''>('');
  const [showMoreFilters, setShowMoreFilters] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<'role' | 'outcome' | null>(null);

  // Expanded card details (in-card progressive disclosure)
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  // Active domain TOC spy
  const [activeSection, setActiveSection] = useState<DomainKey | 'future' | null>(null);
  const spyLockRef = useRef<boolean>(false);
  const spyLockTimer = useRef<number | undefined>(undefined);
  const mobileTocRef = useRef<HTMLDivElement | null>(null);

  // Modals & Palette
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalCapId, setModalCapId] = useState<string | null>(null);
  const [modalReqType, setModalReqType] = useState<string>('general');

  // Load / sync theme
  useEffect(() => {
    const saved = localStorage.getItem('moar_theme') as 'slate' | 'daylight' | null;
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

  // Support URL hash deep-linking on initial load e.g. /capabilities#merchandising-planning or #content
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const matchedDomain = DOMAIN_ORDER.find(
        (d) => d === hash || DOMAIN_SLUG_MAP[d] === hash
      );
      if (matchedDomain) {
        setTimeout(() => {
          const el = document.getElementById(`cap-${matchedDomain}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(matchedDomain);
          }
        }, 300);
      } else if (hash === 'future' || hash === 'future-roadmap') {
        setTimeout(() => {
          const el = document.getElementById('cap-future');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
      }
    }
  }, []);

  const noFilters = !stage && !role && !q && !outcome && !build;

  const filteredList = useMemo(() => {
    return SOL.filter((s) => {
      if (stage && !s.stages.includes(stage)) return false;
      if (role && !ROLE_RECS[role]?.includes(s.id)) return false;
      if (outcome && !s.outcomes.includes(outcome)) return false;
      if (build === 'ai' && !s.ai) return false;
      if (build === 'moar' && s.source !== 'moar') return false;
      if (build === 'partner' && s.source !== 'partner') return false;
      if (q.trim()) {
        const query = q.toLowerCase();
        const haystack = `${s.name} ${s.head} ${s.capability} ${s.challenge} ${s.outcome} ${s.tech.join(' ')} ${DOMAINS[s.domain]}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [stage, role, outcome, build, q]);

  const filteredCounts = useMemo(() => {
    const counts: Partial<Record<DomainKey, number>> = {};
    filteredList.forEach((s) => {
      counts[s.domain] = (counts[s.domain] || 0) + 1;
    });
    return counts;
  }, [filteredList]);

  const visibleDomains = useMemo(
    () => DOMAIN_ORDER.filter((d) => (filteredCounts[d] || 0) > 0),
    [filteredCounts]
  );

  const tocSections = useMemo<(DomainKey | 'future')[]>(
    () => [...visibleDomains, 'future'],
    [visibleDomains]
  );

  // Scroll spy for sticky domain index
  useEffect(() => {
    const handleScroll = () => {
      if (spyLockRef.current) return;
      const scrollPos = window.scrollY + 160;
      let current: DomainKey | 'future' | null = null;
      for (const key of tocSections) {
        const el = document.getElementById(`cap-${key}`);
        if (el && el.offsetTop <= scrollPos) {
          current = key;
        }
      }
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocSections]);

  const jumpToSection = useCallback((key: DomainKey | 'future') => {
    const el = document.getElementById(`cap-${key}`);
    if (!el) return;
    setActiveSection(key);
    spyLockRef.current = true;
    window.clearTimeout(spyLockTimer.current);
    spyLockTimer.current = window.setTimeout(() => {
      spyLockRef.current = false;
    }, 900);
    const top = el.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  const clearFilters = () => {
    setStage(null);
    setRole('');
    setQ('');
    setOutcome('');
    setBuild('');
  };

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openSol = (id: string) => {
    setSelectedSolId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openRequest = (capId: string | null = null, type: string = 'general') => {
    setModalCapId(capId);
    setModalReqType(type);
    setModalOpen(true);
  };

  const handlePaletteAction = (action: PaletteAction) => {
    if (action.type === 'solution') {
      openSol(action.id);
    } else if (action.type === 'section') {
      const el = document.getElementById(action.id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'request') {
      openRequest(null, action.kind);
    } else if (action.type === 'theme') {
      toggleTheme();
    }
  };

  const currentDetailSolution = selectedSolId ? SOL.find((s) => s.id === selectedSolId) : null;

  return (
    <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink)] transition-colors">
      <SiteHeader
        currentPath="/capabilities"
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenConnect={openRequest}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onAction={handlePaletteAction}
      />

      <EnquiryModal
        isOpen={modalOpen}
        capId={modalCapId}
        reqType={modalReqType}
        onClose={() => setModalOpen(false)}
      />

      {/* VIEW 1: DEDICATED SOLUTION DETAIL VIEW (IF SELECTED) */}
      {currentDetailSolution && (
        <SolutionDetailView
          solution={currentDetailSolution}
          onBack={() => setSelectedSolId(null)}
          onSelectSolution={(id) => openSol(id)}
          onOpenRequest={(capId, type) => openRequest(capId, type)}
        />
      )}

      {/* VIEW 2: COMPLETE 26-CAPABILITY CATALOG & INDEX */}
      {!currentDetailSolution && (
        <main className="relative z-10 pt-28 pb-24 sm:pt-32 sm:pb-32">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
            {/* Page Header */}
            <ScrollReveal>
              <div className="flex flex-col justify-between gap-5 border-b border-[var(--line-2)] pb-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="moar-kicker">
                    Full Capability Catalog · {SOL.length} Modules
                  </span>
                  <h1 className="mt-3.5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[var(--ink)] sm:text-[44px]">
                    Every Capability.{' '}
                    <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                      One Operating System.
                    </span>
                  </h1>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[var(--sub)] sm:text-[15px]">
                  Filter by domain, executive role, or delivery model. Click any card for its progressive details or executive briefing.
                </p>
              </div>
            </ScrollReveal>

            {/* Sticky Control & Search Toolbar */}
            <div className="sticky top-20 z-30 mt-6 rounded-[22px] border border-[var(--line-2)] bg-[var(--glass-bg)] p-3 shadow-md backdrop-blur-xl sm:p-3.5">
              <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
                {/* Search Bar */}
                <label className="glass-well flex min-w-0 flex-1 items-center gap-3 rounded-xl px-4 py-2.5">
                  <Search className="h-4 w-4 shrink-0 text-[var(--mut)]" />
                  <input
                    type="text"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={`Search ${SOL.length} capabilities, outcomes, or keywords…`}
                    className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--mut)] focus:outline-none"
                  />
                  {q && (
                    <button
                      type="button"
                      onClick={() => setQ('')}
                      aria-label="Clear search query"
                      className="text-[var(--mut)] hover:text-[var(--ink)]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </label>

                {/* Dropdown Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Role Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      aria-label="Filter by role"
                      aria-expanded={openDropdown === 'role'}
                      onClick={() => setOpenDropdown((prev) => (prev === 'role' ? null : 'role'))}
                      className={`glass-well flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium transition hover:bg-[var(--surface-2)] ${
                        role ? 'font-semibold text-[#1756d7]' : 'text-[var(--ink)]'
                      }`}
                    >
                      <span className="truncate">
                        {role ? `For ${ROLES.find(([k]) => k === role)?.[1] ?? role}` : 'All Roles'}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-[var(--mut)] transition-transform ${
                          openDropdown === 'role' ? 'rotate-180 text-[var(--ink)]' : ''
                        }`}
                      />
                    </button>

                    {openDropdown === 'role' && (
                      <div
                        role="listbox"
                        className="apple-glass palette-panel absolute left-0 top-[calc(100%+8px)] z-50 w-56 rounded-2xl p-1.5 shadow-2xl"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setRole('');
                            setOpenDropdown(null);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium ${
                            role === '' ? 'bg-[#1756d7] text-white' : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
                          }`}
                        >
                          <span>All Roles</span>
                          {role === '' && <Check className="h-3.5 w-3.5" />}
                        </button>
                        {ROLES.map(([k, lbl]) => {
                          const selected = role === k;
                          return (
                            <button
                              key={k}
                              type="button"
                              onClick={() => {
                                setRole(k);
                                setOpenDropdown(null);
                              }}
                              className={`mt-0.5 flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium ${
                                selected ? 'bg-[#1756d7] text-white' : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
                              }`}
                            >
                              <span className="truncate">For {lbl}</span>
                              {selected && <Check className="h-3.5 w-3.5" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Outcome Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      aria-label="Filter by business outcome"
                      aria-expanded={openDropdown === 'outcome'}
                      onClick={() => setOpenDropdown((prev) => (prev === 'outcome' ? null : 'outcome'))}
                      className={`glass-well flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium transition hover:bg-[var(--surface-2)] ${
                        outcome ? 'font-semibold text-[#1756d7]' : 'text-[var(--ink)]'
                      }`}
                    >
                      <span className="truncate">
                        {outcome ? OUT[outcome].l : 'Any Outcome'}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-[var(--mut)] transition-transform ${
                          openDropdown === 'outcome' ? 'rotate-180 text-[var(--ink)]' : ''
                        }`}
                      />
                    </button>

                    {openDropdown === 'outcome' && (
                      <div
                        role="listbox"
                        className="apple-glass palette-panel absolute left-0 top-[calc(100%+8px)] z-50 w-64 rounded-2xl p-1.5 shadow-2xl"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setOutcome('');
                            setOpenDropdown(null);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium ${
                            outcome === '' ? 'bg-[#1756d7] text-white' : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
                          }`}
                        >
                          <span>Any Outcome</span>
                          {outcome === '' && <Check className="h-3.5 w-3.5" />}
                        </button>
                        {(Object.keys(OUT) as OutcomeKey[]).map((k) => {
                          const selected = outcome === k;
                          return (
                            <button
                              key={k}
                              type="button"
                              onClick={() => {
                                setOutcome(k);
                                setOpenDropdown(null);
                              }}
                              className={`mt-0.5 flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium ${
                                selected ? 'bg-[#1756d7] text-white' : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
                              }`}
                            >
                              <span className="truncate">{OUT[k].l}</span>
                              {selected && <Check className="h-3.5 w-3.5" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Delivery Provenance Filter Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowMoreFilters((v) => !v)}
                    className={`glass-well flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium transition hover:bg-[var(--surface-2)] ${
                      build ? 'font-semibold text-[#1756d7]' : 'text-[var(--ink)]'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Delivery</span>
                  </button>
                </div>
              </div>

              {/* Provenance Filter Chips Strip */}
              {showMoreFilters && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-3">
                  <span className="text-[11px] font-medium text-[var(--mut)]">Delivery:</span>
                  {[
                    { id: '', l: 'All Provenance' },
                    { id: 'moar', l: 'MOAR-built' },
                    { id: 'partner', l: 'Partner (Propheus)' },
                    { id: 'ai', l: 'AI-Native' },
                  ].map((chip) => {
                    const active = build === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setBuild(chip.id as any)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          active
                            ? 'bg-[#1756d7] text-white'
                            : 'bg-[var(--surface-1)] text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {chip.l}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Active Filters / Reset Bar */}
            {!noFilters && (
              <div className="mt-4 flex flex-wrap items-center gap-2 px-1 text-xs">
                <span className="text-[var(--mut)]">
                  Showing <strong className="font-semibold text-[var(--ink)]">{filteredList.length}</strong> of {SOL.length} modules
                </span>
                {stage && (
                  <button
                    onClick={() => setStage(null)}
                    className="glass-well inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium text-[var(--sub)] hover:text-[var(--ink)]"
                  >
                    Stage: {STAGES.find((st) => st.key === stage)?.label}
                    <X className="h-3 w-3" />
                  </button>
                )}
                {role && (
                  <button
                    onClick={() => setRole('')}
                    className="glass-well inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium text-[var(--sub)] hover:text-[var(--ink)]"
                  >
                    Role: {ROLES.find(([k]) => k === role)?.[1]}
                    <X className="h-3 w-3" />
                  </button>
                )}
                {outcome && (
                  <button
                    onClick={() => setOutcome('')}
                    className="glass-well inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium text-[var(--sub)] hover:text-[var(--ink)]"
                  >
                    Outcome: {OUT[outcome]?.l}
                    <X className="h-3 w-3" />
                  </button>
                )}
                {build && (
                  <button
                    onClick={() => setBuild('')}
                    className="glass-well inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium text-[var(--sub)] hover:text-[var(--ink)]"
                  >
                    Delivery: {build}
                    <X className="h-3 w-3" />
                  </button>
                )}
                <button
                  onClick={clearFilters}
                  className="ml-auto inline-flex items-center gap-1 font-semibold text-[#1756d7] hover:underline"
                >
                  <X className="h-3.5 w-3.5" />
                  Reset all filters
                </button>
              </div>
            )}

            {/* Mobile / Tablet Sticky Horizontal Domain Index */}
            <div className="sticky top-[140px] z-20 -mx-4 mt-6 px-4 sm:-mx-8 sm:px-8 lg:hidden">
              <div
                ref={mobileTocRef}
                className="apple-nav-pill flex gap-1.5 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {tocSections.map((key) => {
                  const on = activeSection === key;
                  return (
                    <button
                      key={key}
                      onClick={() => jumpToSection(key)}
                      className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        on ? 'bg-[#1756d7] text-white shadow-xs' : 'text-[var(--sub)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {key === 'future' ? 'Roadmap' : DOMAINS[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main 2-Column Catalog Grid: Left Sticky Index | Right Domain Sections */}
            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr]">
              {/* Desktop Sticky Domain Navigation Sidebar */}
              <aside className="hidden lg:block">
                <nav
                  aria-label="Domain topics"
                  className="sticky top-40 flex flex-col gap-1 pr-4"
                >
                  <div className="mb-2 text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[var(--mut)]">
                    DOMAINS ({filteredList.length})
                  </div>
                  <ul className="space-y-0.5">
                    {visibleDomains.map((d) => {
                      const count = filteredCounts[d] || 0;
                      const on = activeSection === d;
                      return (
                        <li key={d}>
                          <button
                            type="button"
                            onClick={() => jumpToSection(d)}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                              on
                                ? 'bg-[#1756d7] text-white font-semibold shadow-xs'
                                : 'text-[var(--sub)] hover:bg-[var(--surface-1)] hover:text-[var(--ink)]'
                            }`}
                          >
                            <span className="truncate">{DOMAINS[d]}</span>
                            <span
                              className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                                on ? 'bg-white/20 text-white' : 'bg-[var(--surface-2)] text-[var(--mut)]'
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpToSection('future')}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                          activeSection === 'future'
                            ? 'bg-[#1756d7] text-white font-semibold'
                            : 'text-[var(--sub)] hover:bg-[var(--surface-1)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <span>Future Roadmap</span>
                        <span className="rounded-full bg-[var(--surface-2)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--mut)]">
                          6
                        </span>
                      </button>
                    </li>
                  </ul>

                  <button
                    onClick={() => openRequest(null, 'general')}
                    className="mt-6 inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
                  >
                    <span>Can&apos;t find it? Talk to us</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </nav>
              </aside>

              {/* Right Content Column: Capability Cards by Domain */}
              <div className="min-w-0">
                {filteredList.length === 0 && (
                  <div className="apple-glass rounded-[24px] p-12 text-center">
                    <p className="text-base text-[var(--sub)]">
                      No capabilities match the selected filters.
                    </p>
                    <button onClick={clearFilters} className="btn-moar mt-4">
                      <span>Clear all filters</span>
                    </button>
                  </div>
                )}

                <div className="space-y-16">
                  {visibleDomains.map((d) => {
                    const items = filteredList.filter((s) => s.domain === d);
                    return (
                      <section
                        key={d}
                        id={`cap-${d}`}
                        className="scroll-mt-36"
                      >
                        {/* Domain Anchor Anchor Hook for deep links */}
                        <div id={DOMAIN_SLUG_MAP[d]} className="scroll-mt-36" />
                        <div id={d} className="scroll-mt-36" />

                        <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--line-2)] pb-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="h-3.5 w-1 rounded-full bg-[#ffc502]" />
                            <h2 className="font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                              {DOMAINS[d]}
                            </h2>
                          </div>
                          <span className="shrink-0 rounded-full bg-[var(--surface-1)] px-3 py-1 font-mono text-[11px] font-semibold tabular-nums text-[var(--sub)] border border-[var(--line)]">
                            {items.length} {items.length === 1 ? 'module' : 'modules'}
                          </span>
                        </div>

                        {/* Responsive Cards Grid */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                          {items.map((s, idx) => {
                            const c = ctaFor(s);
                            const isExpanded = !!expandedCards[s.id];

                            // One-line clean outcome description (max 15-20 words, no filler)
                            const oneLineDesc = s.capability.split('.')[0] + '.';

                            return (
                              <ScrollReveal key={s.id} delayMs={(idx % 2) * 50}>
                                <div
                                  id={s.id}
                                  className="apple-glass relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-5.5 sm:p-6 transition-all hover:border-[#1756d7]/35 hover:shadow-lg"
                                >
                                  {/* Top Row: Status Badge & Experience Chip */}
                                  <div>
                                    <div className="flex items-center justify-between gap-2">
                                      <span className={`bdg ${s.badge}`}>
                                        {BADGES[s.badge]}
                                      </span>
                                      <span className="font-mono text-[10.5px] text-[var(--mut)]">
                                        {s.exp}
                                      </span>
                                    </div>

                                    {/* Headline & Module Name */}
                                    <h3 className="mt-3.5 font-display text-[17px] font-semibold leading-snug text-[var(--ink)] sm:text-lg">
                                      {s.head}
                                    </h3>
                                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--accent-cyan)]">
                                      <span>{s.name}</span>
                                      {s.priorityShowcase && (
                                        <span className="rounded-full bg-[#1756d7]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-cyan)]">
                                          Interactive Studio
                                        </span>
                                      )}
                                    </div>

                                    {/* One-Line Scannable Outcome Description */}
                                    <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--sub)]">
                                      {oneLineDesc}
                                    </p>

                                    {/* Key Impact Metric Box (With Honesty-Critical Illustrative Tag) */}
                                    <div className="glass-well mt-3.5 flex items-center justify-between rounded-xl px-3.5 py-2 text-xs">
                                      <div>
                                        <span className="text-[var(--mut)]">Impact: </span>
                                        <strong className="font-medium text-[var(--ink)]">
                                          {s.outcome}
                                        </strong>
                                      </div>
                                      {s.illus && (
                                        <span className="illtag shrink-0">Illustrative</span>
                                      )}
                                    </div>

                                    {/* PROGRESSIVE DISCLOSURE: Expandable In-Card Drawer */}
                                    {isExpanded && (
                                      <div className="stage-content-transition mt-4 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)] p-3.5 text-xs space-y-2.5">
                                        <div>
                                          <span className="font-semibold text-[var(--ink)]">Challenge: </span>
                                          <span className="text-[var(--sub)]">{s.challenge}</span>
                                        </div>
                                        <div>
                                          <span className="font-semibold text-[var(--ink)]">Full Scope: </span>
                                          <span className="text-[var(--sub)]">{s.capability}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[var(--mut)] pt-1 border-t border-[var(--line)]">
                                          <span>Timeline: {s.time}</span>
                                          <span>Provenance: {BUILD_LABEL(s)} {s.poweredBy ? `(${s.poweredBy})` : ''}</span>
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  {/* Bottom Action Strip */}
                                  <div className="ticket-perf mt-5 flex items-center justify-between gap-2 pt-3.5">
                                    <button
                                      type="button"
                                      onClick={() => toggleExpand(s.id)}
                                      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--mut)] hover:text-[var(--ink)] transition"
                                    >
                                      <span>{isExpanded ? 'Less info' : 'Quick details'}</span>
                                      {isExpanded ? (
                                        <ChevronUp className="h-3.5 w-3.5" />
                                      ) : (
                                        <ChevronDown className="h-3.5 w-3.5" />
                                      )}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => openSol(s.id)}
                                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] transition hover:translate-x-1"
                                    >
                                      <span>{c.label}</span>
                                      <ArrowRight className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </ScrollReveal>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}

                  {/* Future Roadmap Section */}
                  <section
                    id="cap-future"
                    className="scroll-mt-36"
                  >
                    <div id="future-roadmap" className="scroll-mt-36" />
                    <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--line-2)] pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="h-3.5 w-1 rounded-full bg-[#1756d7]" />
                        <h2 className="font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                          Future Roadmap
                        </h2>
                      </div>
                      <span className="shrink-0 rounded-full bg-[var(--surface-1)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--mut)] border border-[var(--line)]">
                        NEXT HORIZONS
                      </span>
                    </div>

                    <ScrollReveal>
                      <div className="apple-glass rounded-[24px] p-6 sm:p-8">
                        <p className="max-w-xl text-sm leading-relaxed text-[var(--sub)]">
                          MOAR RetailOS is architected to scale to 100+ capabilities. These domains are being productized next from our operator playbooks:
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2.5">
                          {FUTURE.map((f) => (
                            <span
                              key={f}
                              className="glass-well rounded-full px-4 py-2 text-xs font-medium text-[var(--ink)]"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    </ScrollReveal>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      <SiteFooter onOpenConnect={openRequest} />
    </div>
  );
}
