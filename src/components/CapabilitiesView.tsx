'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, Play, X, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import SiteShell, { useFilm, useRequest } from './SiteShell';
import { filmForGroup } from '@/data/films';
import CapabilityMedia from './CapabilityMedia';
import { useRevealMotion } from './useRevealMotion';
import { HOME_RETURN_KEY } from './StageExplorer';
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
  homeStage,
}: {
  solution: Solution;
  onClose: () => void;
  fromHome?: boolean;
  homeStage?: string | null;
}) {
  const openRequest = useRequest();
  const router = useRouter();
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

  const label = 'text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--a-sub)]';

  return createPortal(
    <div
      className="home backdrop-fade fixed inset-0 z-50 flex justify-end backdrop-blur-sm"
      style={{ background: 'rgba(0,0,0,0.4)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={solution.name}
        onClick={(e) => e.stopPropagation()}
        className="drawer-slide flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--a-rule)] bg-[color-mix(in_srgb,var(--a-card)_90%,transparent)] p-6 backdrop-blur-2xl sm:rounded-l-[28px] sm:p-10"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="a-eyebrow truncate">{group?.title}</span>
          <div className="flex shrink-0 items-center gap-3">
            {fromHome && (
              <Link
                href={homeStage ? `/?stage=${homeStage}#lifecycle` : '/#lifecycle'}
                onClick={(e) => {
                  // Came here from Home in this tab: step back, exactly like the browser's Back button.
                  let saved = false;
                  try {
                    saved = Boolean(sessionStorage.getItem(HOME_RETURN_KEY));
                  } catch {
                    /* ignore */
                  }
                  if (saved && window.history.length > 1) {
                    e.preventDefault();
                    router.back();
                  }
                }}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--a-blue)] hover:underline"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Back to home
              </Link>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--a-fill)] text-[var(--a-ink)] transition-transform hover:scale-105 active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <h2 className="a-display mt-6 text-[34px] sm:text-[40px]">{solution.name}</h2>
        <p className="a-sub mt-3 text-[18px] leading-snug tracking-[-0.01em]">{solution.head}</p>

        <div className="a-rule mt-8 border-t">
          <div className="a-rule border-b py-5">
            <span className={label}>The problem</span>
            <p className="mt-2 text-[16px] leading-relaxed">{solution.challenge}</p>
          </div>
          <div className="a-rule border-b py-5">
            <span className={label}>How it works</span>
            <p className="mt-2 text-[16px] leading-relaxed">{solution.capability}</p>
          </div>
          {solution.outcome && (
            <div className="a-rule border-b py-5">
              <span className={label}>{solution.outcomeLabel ?? 'What it delivers'}</span>
              <p className="mt-2 text-[16px] font-semibold leading-relaxed">{solution.outcome}</p>
              {solution.illus && <p className="a-sub mt-1 text-xs">Illustrative outcome.</p>}
            </div>
          )}
        </div>

        {solution.caps.length > 0 && (
          <div className="mt-8">
            <h3 className="text-[18px] font-semibold tracking-[-0.02em]">What&rsquo;s included</h3>
            <ul className="a-rule mt-3 divide-y divide-[var(--a-rule)] border-y text-[15px]">
              {solution.caps.map((c) => (
                <li key={c} className="flex items-start gap-3 py-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--a-blue)]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="a-sub mt-6 text-[13px]">
          Delivery: {BUILD_LABEL(solution)}
          {solution.poweredBy ? ` (${solution.poweredBy})` : ''}
        </p>

        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={() => {
              onClose();
              openRequest(group?.key ?? null, 'general');
            }}
            className="a-btn a-btn-primary w-full sm:w-auto"
          >
            Contact us <ArrowRight className="h-[18px] w-[18px]" />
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
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <h2 data-m="up" id={`${group.key}-h`} className="a-display text-[clamp(32px,4.4vw,52px)] text-balance">
            {group.title}
          </h2>
          <p data-m="up" className="a-sub mt-4 text-[19px] leading-snug tracking-[-0.01em] sm:text-[21px]">
            {group.sentence}
          </p>
          {film && (
            <div data-m="up" className="mt-6">
              <button
                type="button"
                onClick={() => openFilm(film.key)}
                className="group inline-flex h-12 items-center gap-3 rounded-full border border-[var(--a-rule)] bg-[var(--a-card)] pl-2 pr-5 text-[15px] font-medium transition-[background-color,transform] duration-150 hover:bg-[var(--a-fill)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a-blue)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--a-blue)] text-white transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
                Watch 60-second film
              </button>
            </div>
          )}

          <div data-m="up" className="a-rule mt-9 border-t">
            {[
              ['The problem', group.problem],
              ['What we do', group.approach],
              [group.outcomeLabel ?? 'The result', group.outcome],
            ].map(([t, body]) => (
              <div key={t} className="a-rule grid gap-1.5 border-b py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--a-sub)] sm:pt-1">{t}</h3>
                <p className="text-[16px] leading-relaxed tracking-[-0.005em]">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-5">
          <div data-m="up" className="overflow-hidden rounded-[28px] border border-[var(--a-rule)] bg-[var(--a-card)] p-3 shadow-[0_2px_24px_rgba(0,0,0,0.04)] sm:p-4">
            <CapabilityMedia group={group.key} />
          </div>

          <dl className="grid grid-cols-1 gap-6">
            {group.stats.map((s) => (
              <div key={s.label} data-m="stat">
                <dd className="text-[64px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[var(--a-blue)]">
                  {s.value}
                </dd>
                <dt className="a-sub mt-2 text-[15px] leading-snug">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {solutions.length > 0 && (
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2">
          {solutions.map((s) => (
            <li key={s.id} id={s.id} className="scroll-mt-28">
              <button
                data-m="card"
                type="button"
                onClick={() => onOpen(s.id)}
                className="group flex h-full w-full flex-col rounded-[24px] border border-[var(--a-rule)] bg-[var(--a-card)] p-6 text-left transition-[border-color,background-color] duration-200 hover:border-[color-mix(in_srgb,var(--a-blue)_45%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a-blue)] sm:p-7"
              >
                <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{s.name}</h3>
                <p className="a-sub mb-6 mt-2 text-[15px] leading-relaxed">{s.head}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="text-[14px] font-medium text-[var(--a-blue)]">View details</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--a-fill)] text-[var(--a-blue)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[var(--a-blue)] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ------------------------------------------------------------ page */

function Capabilities() {
  const root = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<StageKey | null>(null);
  const [activeGroup, setActiveGroup] = useState<string>(CAPABILITY_GROUPS[0].key);
  const [openId, setOpenId] = useState<string | null>(null);
  const [groupPickerOpen, setGroupPickerOpen] = useState(false);
  const [fromHome, setFromHome] = useState(false);
  const [homeStage, setHomeStage] = useState<string | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setFromHome(q.get('from') === 'home');
    setHomeStage(q.get('homeStage'));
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

  // Deep links: /capabilities#<group-key> or /capabilities#<solution-id>.
  // The page keeps growing and shrinking while images, fonts and reveal motion settle, so one scroll
  // lands in the wrong place (and a client-side visit from Home keeps Home's scroll position).
  // Re-apply the scroll as the layout settles, until the visitor scrolls themselves.
  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];
    let stop = () => {};
    const sync = () => {
      stop();
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const sol = byId(hash);
      const key = sol ? groupForSolution(hash)?.key : groupByKey(hash)?.key;
      if (!key) return;
      if (sol) setOpenId(hash);
      setActiveGroup(key);
      let moved = false;
      const go = () => {
        if (moved) return;
        document.getElementById(key)?.scrollIntoView({ behavior: 'instant' });
        setActiveGroup(key);
      };
      const user = () => {
        moved = true;
      };
      const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;
      events.forEach((e) => window.addEventListener(e, user, { passive: true }));
      go();
      const raf = requestAnimationFrame(() => requestAnimationFrame(go));
      timers = [100, 300, 700, 1400].map((ms) => setTimeout(go, ms));
      stop = () => {
        cancelAnimationFrame(raf);
        timers.forEach(clearTimeout);
        events.forEach((e) => window.removeEventListener(e, user));
      };
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => {
      stop();
      window.removeEventListener('hashchange', sync);
    };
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

  useRevealMotion(root, [stage]);

  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
      on
        ? 'border-[var(--a-ink)] bg-[var(--a-ink)] text-[var(--a-bg)]'
        : 'border-[var(--a-rule)] text-[var(--a-sub)] hover:bg-[var(--a-fill)] hover:text-[var(--a-ink)]'
    }`;

  return (
    <div ref={root} className="home">
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
      <div className="grid items-start gap-10 lg:grid-cols-[256px_1fr] lg:gap-16">
        {/* Sidebar */}
        <aside className="hidden lg:sticky lg:top-28 lg:block">
          <nav aria-label="Capability groups" className="no-scrollbar max-h-[calc(100vh-8rem)] space-y-9 overflow-y-auto p-1">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--a-sub)]">Capability groups</p>
              <ul ref={listRef} className="a-rule relative mt-3 border-l">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px top-0 w-[2px] rounded-full bg-[var(--a-blue)] transition-[transform,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ height: ind.h, transform: `translateY(${ind.y}px)`, opacity: ind.show ? 1 : 0 }}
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
                        className={`flex w-full items-center justify-between gap-2 py-2.5 pl-4 pr-1 text-left text-[15px] tracking-[-0.01em] transition-colors duration-200 ${
                          on ? 'font-semibold text-[var(--a-ink)]' : 'text-[var(--a-sub)] hover:text-[var(--a-ink)]'
                        }`}
                      >
                        <span className="truncate">{g.title}</span>
                        <span className="text-[12px] tabular-nums text-[var(--a-sub)]">{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--a-sub)]">Filter by stage</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <button type="button" onClick={() => setStage(null)} aria-pressed={!stage} className={chip(!stage)}>
                  All
                </button>
                {STAGES.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setStage(stage === s.key ? null : s.key)}
                    aria-pressed={stage === s.key}
                    className={chip(stage === s.key)}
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
          <header className="max-w-3xl">
            <h1 data-m="up" className="a-display text-[clamp(36px,6vw,68px)] text-balance">
              23 capabilities across five retail solution areas.
            </h1>
            <p data-m="up" className="a-sub mt-5 text-[19px] leading-snug tracking-[-0.01em] sm:text-[22px]">
              Each group solves one retail problem end to end. Open any solution for
              the problem, the approach and the outcome.
            </p>
          </header>

          {/* Mobile controls: segmented group track + switcher */}
          <div className="sticky top-16 z-20 -mx-5 mt-8 border-b border-[var(--a-rule)] bg-[color-mix(in_srgb,var(--a-bg)_82%,transparent)] px-5 py-3 backdrop-blur-xl sm:top-[72px] sm:-mx-8 sm:px-8 lg:hidden">
            <div role="tablist" aria-label="Capability groups" className="grid grid-cols-5 gap-1 rounded-2xl bg-[var(--a-fill)] p-1">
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
                    className={`flex h-9 items-center justify-center rounded-xl text-center text-[12px] font-semibold transition-all ${
                      on ? 'bg-[var(--a-card)] text-[var(--a-ink)] shadow-[0_1px_6px_rgba(0,0,0,0.12)]' : 'text-[var(--a-sub)]'
                    }`}
                  >
                    0{i + 1}
                  </button>
                );
              })}
            </div>

            {(() => {
              const activeIdx = Math.max(0, visibleGroups.findIndex((g) => g.key === activeGroup));
              const currentGroup = visibleGroups[activeIdx] || visibleGroups[0];
              const nav =
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--a-rule)] bg-[var(--a-card)] text-[var(--a-ink)] disabled:opacity-30';
              return (
                <div className="mt-2">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (activeIdx > 0) jump(visibleGroups[activeIdx - 1].key);
                        setGroupPickerOpen(false);
                      }}
                      disabled={activeIdx === 0}
                      aria-label="Previous capability group"
                      className={nav}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setGroupPickerOpen(!groupPickerOpen)}
                      className="flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-1 text-center"
                      aria-expanded={groupPickerOpen}
                    >
                      <span className="truncate text-[14px] font-semibold tracking-[-0.01em]">
                        <span className="text-[var(--a-blue)]">0{activeIdx + 1} · </span>
                        {currentGroup ? currentGroup.title : 'All Groups'}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-[var(--a-sub)] transition-transform duration-200 ${
                          groupPickerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (activeIdx < visibleGroups.length - 1) jump(visibleGroups[activeIdx + 1].key);
                        setGroupPickerOpen(false);
                      }}
                      disabled={activeIdx >= visibleGroups.length - 1}
                      aria-label="Next capability group"
                      className={nav}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {groupPickerOpen && (
                    <div className="menu-drop mt-2 grid grid-cols-1 gap-1 rounded-[20px] border border-[var(--a-rule)] bg-[var(--a-card)] p-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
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
                            className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition ${
                              isCurrent ? 'bg-[var(--a-fill)] font-semibold' : 'hover:bg-[var(--a-fill)]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs font-semibold text-[var(--a-blue)]">0{idx + 1}</span>
                              <span className="text-[14px]">{g.title}</span>
                            </div>
                            <span className="a-sub text-[12px]">{g.solutionIds.length} solutions</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          <label className="a-sub mt-6 flex items-center gap-3 text-xs font-medium lg:hidden">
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

          <div className="mt-16 space-y-28 sm:space-y-36 lg:space-y-44">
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
          <div data-m="up" className="mt-28 rounded-[28px] bg-[var(--a-dark)] p-7 text-white sm:mt-36 sm:rounded-[36px] sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="a-display text-[30px] sm:text-[40px]">Need a tailored workflow or live pilot?</h3>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#a1a1a6]">
                  Test any of these 23 capabilities on your own SKU data in 4–8 weeks with zero upfront risk.
                </p>
              </div>
              <Link href="/contact" className="a-btn a-btn-primary shrink-0">
                Contact us <ArrowRight className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </div>

          <p className="a-sub mt-16 text-xs">{RESULTS_NOTE}</p>
        </div>
      </div>

      {openSolution && <SolutionDrawer solution={openSolution} onClose={closeDrawer} fromHome={fromHome} homeStage={homeStage} />}
    </div>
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
