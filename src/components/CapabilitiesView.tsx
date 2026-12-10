'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { ArrowRight, Check, Play, X, ChevronLeft, ChevronRight, ChevronDown, Layers } from 'lucide-react';
import SiteShell, { useFilm, useRequest } from './SiteShell';
import { filmForGroup } from '@/data/films';
import CapabilityMedia from './CapabilityMedia';
import ScrollReveal from './ScrollReveal';
import {
  CAPABILITY_GROUPS,
  RESULTS_NOTE,
  groupByKey,
  groupForSolution,
  type CapabilityGroup,
} from '@/data/capability-groups';
import {
  BUILD_LABEL,
  SOL,
  STAGES,
  byId,
  type Solution,
  type StageKey,
} from '@/data/retailos-data';

/* ------------------------------------------------------------ drawer */

function SolutionDrawer({
  solution,
  onClose,
  fromHome,
}: {
  solution: Solution;
  onClose: () => void;
  fromHome?: boolean;
}) {
  const openRequest = useRequest();
  const group = groupForSolution(solution.id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const block = 'surface-well rounded-2xl p-4';
  const label =
    'font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)]';

  return createPortal(
    <div
      className="backdrop-fade fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={solution.name}
        onClick={(e) => e.stopPropagation()}
        className="drawer-slide float-panel flex h-full w-full max-w-xl flex-col overflow-y-auto p-6 sm:p-9"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate text-xs font-medium text-[var(--mut)]">
              {group?.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
          {fromHome && (
            <Link
              href="/#lifecycle"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-cyan)] hover:underline"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back to home
            </Link>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="pill-elevated flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--ink)] hover:text-[var(--accent-cyan)]"
          >
            <X className="h-4 w-4" />
          </button>
          </div>
        </div>

        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-[var(--ink)]">
          {solution.name}
        </h2>
        <p className="mt-2 text-base text-[var(--sub)]">{solution.head}</p>

        <div className="mt-6 space-y-3">
          <div className={block}>
            <span className={label}>The problem</span>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--sub)]">
              {solution.challenge}
            </p>
          </div>
          <div className={block}>
            <span className={label}>How it works</span>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--sub)]">
              {solution.capability}
            </p>
          </div>
          {solution.outcome && (
            <div className={block}>
              <span className={label}>{solution.outcomeLabel ?? 'What it delivers'}</span>
              <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--ink)]">
                {solution.outcome}
              </p>
              {solution.illus && (
                <p className="mt-1 text-xs text-[var(--mut)]">Illustrative outcome.</p>
              )}
            </div>
          )}
        </div>

        {solution.caps.length > 0 && (
          <div className="mt-6">
            <h3 className="font-display text-sm font-semibold text-[var(--ink)]">
              What&rsquo;s included
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-[var(--sub)]">
              {solution.caps.map((c) => (
                <li key={c} className="row-elevated flex items-start gap-2.5 rounded-xl px-3.5 py-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 text-xs text-[var(--mut)]">
          Timeline: {solution.time} · Delivery: {BUILD_LABEL(solution)}
          {solution.poweredBy ? ` (${solution.poweredBy})` : ''}
        </p>

        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={() => {
              onClose();
              openRequest(group?.key ?? null, 'general');
            }}
            className="btn-moar-gold w-full justify-center sm:w-auto"
          >
            <span>Contact us</span>
            <span className="btn-moar-gold-disc">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ------------------------------------------------------------ group */

function GroupSection({
  group,
  solutions,
  onOpen,
}: {
  group: CapabilityGroup;
  solutions: Solution[];
  onOpen: (id: string) => void;
}) {
  const openFilm = useFilm();
  const film = filmForGroup(group.key);
  return (
    <section
      id={group.key}
      aria-labelledby={`${group.key}-h`}
      className="scroll-mt-44 sm:scroll-mt-36 lg:scroll-mt-28"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <ScrollReveal variant="up" className="lg:col-span-7">
          <div>
            <div className="font-mono text-xs font-semibold text-[#1756d7]">
              {group.timeline}
            </div>
            <h2
              id={`${group.key}-h`}
              className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
            >
              {group.title}
            </h2>
            <p className="mt-2.5 text-base text-[var(--sub)] sm:text-lg">{group.sentence}</p>
            {film && (
              <button
                type="button"
                onClick={() => openFilm(film.key)}
                className="group mt-4 inline-flex items-center gap-2.5 rounded-full py-1 pr-3 text-sm font-semibold text-[#1756d7] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1756d7]"
              >
                <span className="pill-elevated flex h-8 w-8 items-center justify-center rounded-full">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
                Watch 60-second film
              </button>
            )}

            <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--sub)]">
              {[
                ['The problem', group.problem],
                ['What we do', group.approach],
                [group.outcomeLabel ?? 'The result', group.outcome],
              ].map(([t, body]) => (
                <div
                  key={t}
                  className="surface-well grid gap-1 rounded-2xl px-4 py-3.5 sm:grid-cols-[120px_1fr] sm:gap-5"
                >
                  <h3 className="font-display text-sm font-semibold text-[var(--ink)]">{t}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <ScrollReveal variant="zoom" delayMs={100} parallaxY={-10}>
            <div className="card-elevated rounded-3xl p-3 sm:p-4">
              <CapabilityMedia group={group.key} />
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={140} variant="up">
            <dl className="grid grid-cols-1 gap-2.5 sm:gap-3">
              {group.stats.map((s) => (
                <div key={s.label} className="row-elevated flex flex-col justify-between rounded-2xl p-3.5 sm:p-4">
                  <dd className="font-display text-xl font-bold tabular-nums text-[var(--ink)] sm:text-2xl">
                    {s.value}
                  </dd>
                  <dt className="mt-1 text-[11px] leading-snug text-[var(--mut)]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </div>

      {solutions.length > 0 && (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-7 md:grid-cols-2">
          {solutions.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-28">
              <ScrollReveal delayMs={(i % 2) * 80} variant="up" className="h-full">
                <button
                  type="button"
                  onClick={() => onOpen(s.id)}
                  className="card-elevated lift group flex h-full w-full flex-col rounded-2xl p-5 text-left sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="pill-elevated rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[var(--mut)]">
                      {s.time}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--ink)] transition group-hover:text-[var(--accent-cyan)]">
                    {s.name}
                  </h3>
                  <p className="mb-5 mt-1.5 text-sm leading-relaxed text-[var(--sub)]">
                    {s.head}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-[13px] font-semibold text-[var(--accent-cyan)]">
                      View details
                    </span>
                    <span className="surface-well flex h-8 w-8 items-center justify-center rounded-full text-[var(--accent-cyan)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#1756d7] group-hover:text-white group-hover:shadow-[0_6px_14px_-2px_rgba(23,86,215,0.45)]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ------------------------------------------------------------ page */

function Capabilities() {
  const [stage, setStage] = useState<StageKey | null>(null);
  const [activeGroup, setActiveGroup] = useState<string>(CAPABILITY_GROUPS[0].key);
  const [openId, setOpenId] = useState<string | null>(null);
  const [groupPickerOpen, setGroupPickerOpen] = useState(false);
  const [fromHome, setFromHome] = useState(false);
  useEffect(() => {
    setFromHome(new URLSearchParams(window.location.search).get('from') === 'home');
  }, []);

  const filtered = useMemo(
    () => SOL.filter((s) => !stage || s.stages.includes(stage)),
    [stage]
  );
  const visibleGroups = useMemo(
    () =>
      CAPABILITY_GROUPS.filter((g) =>
        filtered.some((s) => g.solutionIds.includes(s.id))
      ),
    [filtered]
  );

  // Deep links: /capabilities#<group-key> or /capabilities#<solution-id>
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      if (byId(hash)) {
        setOpenId(hash);
        document.getElementById(groupForSolution(hash)?.key ?? '')?.scrollIntoView();
      } else if (groupByKey(hash)) {
        document.getElementById(hash)?.scrollIntoView();
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  // Highlight the group currently on screen.
  useEffect(() => {
    const onScroll = () => {
      const line = window.scrollY + 180;
      let current = visibleGroups[0]?.key;
      for (const g of visibleGroups) {
        const el = document.getElementById(g.key);
        if (el && el.offsetTop <= line) current = g.key;
      }
      if (current) setActiveGroup(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [visibleGroups]);

  const closeDrawer = useCallback(() => {
    setOpenId(null);
    if (window.location.hash && byId(window.location.hash.replace('#', ''))) {
      history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  const jump = (key: string) => {
    setActiveGroup(key);
    document.getElementById(key)?.scrollIntoView({ behavior: 'smooth' });
  };

  const listRef = useRef<HTMLUListElement | null>(null);
  const [ind, setInd] = useState({ y: 0, h: 0, show: false });
  useEffect(() => {
    const li = listRef.current?.querySelector<HTMLElement>(`[data-key="${activeGroup}"]`);
    if (!li) return;
    setInd((prev) =>
      prev.y === li.offsetTop && prev.h === li.offsetHeight && prev.show
        ? prev
        : { y: li.offsetTop, h: li.offsetHeight, show: true }
    );
  }, [activeGroup, visibleGroups]);

  const openSolution = openId ? byId(openId) : undefined;

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
      <div className="grid items-start gap-10 lg:grid-cols-[268px_1fr] lg:gap-16">
        {/* Sidebar */}
        <aside className="hidden lg:sticky lg:top-28 lg:block">
          <nav
            aria-label="Capability groups"
            className="no-scrollbar max-h-[calc(100vh-8rem)] space-y-5 overflow-y-auto p-1"
          >
            <div className="card-elevated rounded-2xl p-3.5">
              <p className="px-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                Capability groups
              </p>
              <ul ref={listRef} className="surface-well relative mt-2.5 space-y-1 rounded-xl p-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1 top-0 rounded-xl bg-[#1756d7] shadow-[0_8px_20px_-4px_rgba(23,86,215,0.5)] transition-[transform,height] duration-300 ease-out"
                  style={{
                    height: ind.h,
                    transform: `translateY(${ind.y}px)`,
                    opacity: ind.show ? 1 : 0,
                  }}
                />
                {visibleGroups.map((g) => {
                  const count = filtered.filter((s) => g.solutionIds.includes(s.id)).length;
                  const on = activeGroup === g.key;
                  return (
                    <li key={g.key} data-key={g.key}>
                      <button
                        type="button"
                        onClick={() => jump(g.key)}
                        aria-current={on ? 'true' : undefined}
                        className={`relative z-10 flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-200 ${
                          on
                            ? 'font-semibold text-white'
                            : 'text-[var(--sub)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <span className="truncate">{g.title}</span>
                        <span
                          className={`font-mono text-[11px] ${
                            on ? 'text-white/85' : 'text-[var(--mut)]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="card-elevated rounded-2xl p-3.5">
              <p className="px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                Filter by stage
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5 px-1">
                <button
                  type="button"
                  onClick={() => setStage(null)}
                  aria-pressed={!stage}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    !stage
                      ? 'bg-[#1756d7] font-semibold text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.45)]'
                      : 'pill-elevated text-[var(--sub)] hover:text-[var(--ink)]'
                  }`}
                >
                  All
                </button>
                {STAGES.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setStage(stage === s.key ? null : s.key)}
                    aria-pressed={stage === s.key}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      stage === s.key
                        ? 'bg-[#1756d7] font-semibold text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.45)]'
                        : 'pill-elevated text-[var(--sub)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0">
          <header className="max-w-2xl">
            <h1
              className="hero-in font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl"
              style={{ ['--d' as string]: '0ms' }}
            >
              25 capabilities across five retail solution areas.
            </h1>
            <p
              className="hero-in mt-4 text-base text-[var(--sub)] sm:text-lg"
              style={{ ['--d' as string]: '80ms' }}
            >
              Each group solves one retail problem end to end. Open any solution for
              the problem, the approach and the outcome.
            </p>
          </header>

          {/* Mobile controls: 5-segment track & group switcher with frosted blur + shadow */}
          <div className="frosted-sticky sticky top-16 z-20 -mx-4 mt-8 px-4 py-3 transition-colors duration-200 sm:top-[72px] sm:-mx-8 sm:px-8 lg:hidden">
            {/* 5-segment quick progress track (all groups visible, 0 scrollbars) */}
            <div
              role="tablist"
              aria-label="Capability groups"
              className="surface-well grid grid-cols-5 gap-1 rounded-2xl p-1"
            >
              {visibleGroups.map((g, i) => {
                const on = activeGroup === g.key;
                return (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => {
                      jump(g.key);
                      setGroupPickerOpen(false);
                    }}
                    aria-label={`Group 0${i + 1}: ${g.title}`}
                    className={`relative flex h-9 flex-col items-center justify-center rounded-xl text-center transition-all ${
                      on
                        ? 'bg-[#1756d7] font-bold text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.45)]'
                        : 'text-[var(--mut)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-semibold leading-none">
                      0{i + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Group Controller with Prev / Next & Dropdown Picker */}
            {(() => {
              const activeIdx = Math.max(0, visibleGroups.findIndex((g) => g.key === activeGroup));
              const currentGroup = visibleGroups[activeIdx] || visibleGroups[0];
              return (
                <div className="mt-2">
                  <div className="surface-well flex items-center justify-between gap-2 rounded-2xl p-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (activeIdx > 0) {
                          jump(visibleGroups[activeIdx - 1].key);
                        }
                        setGroupPickerOpen(false);
                      }}
                      disabled={activeIdx === 0}
                      aria-label="Previous capability group"
                      className="pill-elevated flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--ink)] disabled:opacity-30 disabled:shadow-none"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setGroupPickerOpen(!groupPickerOpen)}
                      className="flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-0.5 text-center"
                      aria-expanded={groupPickerOpen}
                    >
                      <span className="truncate font-display text-xs font-semibold text-[var(--ink)]">
                        <span className="font-mono font-bold text-[var(--accent-cyan)]">0{activeIdx + 1} · </span>
                        {currentGroup ? currentGroup.title : 'All Groups'}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-[var(--mut)] transition-transform duration-200 ${
                          groupPickerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (activeIdx < visibleGroups.length - 1) {
                          jump(visibleGroups[activeIdx + 1].key);
                        }
                        setGroupPickerOpen(false);
                      }}
                      disabled={activeIdx >= visibleGroups.length - 1}
                      aria-label="Next capability group"
                      className="pill-elevated flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--ink)] disabled:opacity-30 disabled:shadow-none"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Dropdown menu to jump directly to any group */}
                  {groupPickerOpen && (
                    <div className="menu-drop float-panel mt-2 grid grid-cols-1 gap-1 rounded-2xl p-1.5">
                      {visibleGroups.map((g, idx) => {
                        const isCurrent = idx === activeIdx;
                        return (
                          <button
                            key={g.key}
                            type="button"
                            onClick={() => {
                              jump(g.key);
                              setGroupPickerOpen(false);
                            }}
                            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition ${
                              isCurrent
                                ? 'bg-[#1756d7] font-bold text-white shadow-[0_6px_14px_-3px_rgba(23,86,215,0.4)]'
                                : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={`font-mono text-xs font-semibold ${isCurrent ? 'text-[#ffc502]' : 'text-[var(--mut)]'}`}>
                                0{idx + 1}
                              </span>
                              <span className="font-display text-xs font-medium">{g.title}</span>
                            </div>
                            <span className={`text-[11px] ${isCurrent ? 'text-white/80' : 'text-[var(--mut)]'}`}>
                              {g.solutionIds.length} solutions
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          <label className="mt-6 flex items-center gap-3 text-xs font-medium text-[var(--sub)] lg:hidden">
            Stage
            <select
              value={stage ?? ''}
              onChange={(e) => setStage((e.target.value || null) as StageKey | null)}
              className="moar-input select-pill !w-auto !py-2 !pl-4 text-xs"
            >
              <option value="">All stages</option>
              {STAGES.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.num} · {s.label}
                </option>
              ))}
            </select>
          </label>

          <div className="mt-16 space-y-32 sm:space-y-40 lg:space-y-48">
            {visibleGroups.map((g) => (
              <GroupSection
                key={g.key}
                group={g}
                solutions={filtered.filter((s) => g.solutionIds.includes(s.id))}
                onOpen={setOpenId}
              />
            ))}
          </div>

          {/* Bottom Reach Out CTA */}
          <ScrollReveal variant="zoom">
            <div className="moar-hero-stage mt-28 rounded-3xl p-7 text-white sm:mt-36 sm:p-11">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Need a tailored workflow or live pilot?
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80">
                    Test any of these 25 capabilities on your own SKU data in 4–8 weeks with zero upfront risk.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="btn-moar-gold shrink-0"
                >
                  <span>Contact us</span>
                  <span className="btn-moar-gold-disc">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <p className="mt-16 text-xs text-[var(--mut)]">{RESULTS_NOTE}</p>
        </div>
      </div>

      {openSolution && <SolutionDrawer solution={openSolution} onClose={closeDrawer} fromHome={fromHome} />}
    </div>
  );
}

export default function CapabilitiesView() {
  return (
    <SiteShell currentPath="/capabilities">
      <Capabilities />
    </SiteShell>
  );
}
