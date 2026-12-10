'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight, ChevronDown, X } from 'lucide-react';
import { useRequest } from './SiteShell';
import { groupByKey, groupForSolution } from '@/data/capability-groups';
import { gsap } from '@/lib/gsap';
import { STAGES, STAGE_LAYOUT, byId, type StageEntry } from '@/data/retailos-data';

type QuickView = {
  id: string;
  name: string;
  category?: string;
  summary: string;
  outcome: string;
  outcomeLabel?: string;
  covers: string[];
  group: string | null;
  href: string;
};

/** Compact summary popup. Deliberately lighter than the capabilities drawer. */
function QuickViewModal({ item, stageLabel, onClose }: { item: QuickView; stageLabel: string; onClose: () => void }) {
  const openRequest = useRequest();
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

  const label = 'font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)]';
  return createPortal(
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        onClick={(e) => e.stopPropagation()}
        className="float-panel max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold text-[#1756d7]">
              {stageLabel}
              {item.category ? ` · ${item.category}` : ''}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--ink)]">
              {item.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pill-elevated flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--ink)] hover:text-[var(--accent-cyan)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-[var(--sub)]">{item.summary}</p>

        {item.outcome && (
          <div className="surface-well mt-5 rounded-2xl p-4">
            <span className={label}>{item.outcomeLabel ?? 'What it delivers'}</span>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--ink)]">{item.outcome}</p>
          </div>
        )}

        {item.covers.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.covers.map((c) => (
              <li
                key={c}
                className="pill-elevated inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--sub)]"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" />
                {c}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              openRequest(item.group, 'general');
            }}
            className="btn-moar-gold justify-center"
          >
            <span>Contact us</span>
            <span className="btn-moar-gold-disc">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
          <Link
            href={item.href}
            className="text-[13px] font-semibold text-[var(--accent-cyan)] hover:underline"
          >
            See full details →
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}

/** The nine-stage retail lifecycle. Click or hover a stage to see what it covers. */
export default function StageExplorer() {
  const [active, setActive] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [quick, setQuick] = useState<QuickView | null>(null);
  const stage = STAGES[active];
  const layout = STAGE_LAYOUT[stage.key];
  const swapRef = useRef<HTMLDivElement | null>(null);
  const firstStage = useRef(true);
  useEffect(() => {
    if (firstStage.current) {
      firstStage.current = false;
      return;
    }
    const el = swapRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tween = gsap.fromTo(
      Array.from(el.children),
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity,visibility' }
    );
    return () => {
      tween.kill();
    };
  }, [stage.key]);
  const resolve = (e: StageEntry): (QuickView & { name: string }) | null => {
    if (e.group) {
      const g = groupByKey(e.id);
      if (!g) return null;
      return {
        id: e.id,
        name: e.category ?? g.title,
        category: undefined,
        summary: g.sentence,
        outcome: g.outcome,
        outcomeLabel: g.outcomeLabel,
        covers: g.includes,
        group: g.key,
        href: `/capabilities?from=home#${g.key}`,
      };
    }
    const sol = byId(e.id);
    if (!sol) return null;
    return {
      id: sol.id,
      name: sol.name,
      category: e.category,
      summary: sol.capability,
      outcome: sol.outcome,
      outcomeLabel: sol.outcomeLabel,
      covers: [...(layout.capabilities?.[sol.id] ?? []), ...sol.caps].slice(0, 5),
      group: groupForSolution(sol.id)?.key ?? null,
      href: `/capabilities?from=home#${sol.id}`,
    };
  };
  const mainItems = layout.main.map(resolve).filter((x): x is NonNullable<typeof x> => !!x);
  const supportingItems = (layout.supporting ?? []).map(resolve).filter((x): x is NonNullable<typeof x> => !!x);
  const count = mainItems.length + supportingItems.length;

  const touchStartX = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -50 && active < STAGES.length - 1) {
      setActive((i) => i + 1);
    } else if (deltaX > 50 && active > 0) {
      setActive((i) => i - 1);
    }
    touchStartX.current = null;
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % STAGES.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + STAGES.length) % STAGES.length);
    }
  };

  return (
    <div>
      {/* ------------------------------------------------------------
          MOBILE & TABLET LAYOUT (< lg): Clean 9-segment track + stepper
          No horizontal scrollbar, full access to all stages in 1 tap
         ------------------------------------------------------------ */}
      <div className="lg:hidden">
        {/* 9-stage segmented progress bar */}
        <div
          role="tablist"
          aria-label="Retail lifecycle stages (mobile)"
          className="grid grid-cols-9 gap-1"
        >
          {STAGES.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.key}
                role="tab"
                type="button"
                id={`stage-mobile-${s.key}`}
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => {
                  setActive(i);
                  setPickerOpen(false);
                }}
                aria-label={`Stage ${s.num}: ${s.label}`}
                className={`relative flex h-9 min-w-0 flex-col items-center justify-center rounded-xl px-0 text-center transition-all sm:h-10 ${
                  on
                    ? 'bg-[#1756d7] text-white font-bold shadow-sm'
                    : 'bg-[var(--surface-1)] text-[var(--mut)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="font-mono text-[10.5px] font-semibold leading-none sm:text-[11px]">
                  {s.num}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active stage controller with Prev/Next buttons & dropdown picker */}
        <div className="mt-2.5">
          <div className="surface-well flex items-center justify-between gap-2 rounded-2xl p-1.5">
            <button
              type="button"
              onClick={() => {
                setActive((i) => Math.max(0, i - 1));
                setPickerOpen(false);
              }}
              disabled={active === 0}
              aria-label="Previous stage"
              className="pill-elevated flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--ink)] disabled:opacity-30 disabled:shadow-none"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen(!pickerOpen)}
              className="flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-1 text-center"
              aria-expanded={pickerOpen}
            >
              <span className="truncate font-display text-sm font-semibold text-[var(--ink)]">
                <span className="font-mono text-xs font-bold text-[var(--accent-cyan)]">{stage.num} · </span>
                {stage.label}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[var(--mut)] transition-transform duration-200 ${
                  pickerOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setActive((i) => Math.min(STAGES.length - 1, i + 1));
                setPickerOpen(false);
              }}
              disabled={active === STAGES.length - 1}
              aria-label="Next stage"
              className="pill-elevated flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--ink)] disabled:opacity-30 disabled:shadow-none"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Quick jump picker menu */}
          {pickerOpen && (
            <div className="menu-drop float-panel mt-2.5 grid grid-cols-1 gap-1 rounded-2xl p-1.5 sm:grid-cols-3">
              {STAGES.map((s, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => {
                      setActive(idx);
                      setPickerOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition ${
                      isCurrent
                        ? 'bg-[#1756d7]/10 font-bold text-[#1756d7]'
                        : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`font-mono text-xs font-semibold ${isCurrent ? 'text-[#1756d7]' : 'text-[var(--mut)]'}`}>
                        {s.num}
                      </span>
                      <span className="font-display text-sm font-medium">{s.label}</span>
                    </div>
                    {isCurrent && (
                      <span className="h-2 w-2 rounded-full bg-[#1756d7]" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------
          DESKTOP LAYOUT (>= lg): 9-column recessed dock + floating shadow pill
         ------------------------------------------------------------ */}
      <div
        role="tablist"
        aria-label="Retail lifecycle stages"
        onKeyDown={onKey}
        className="surface-well relative hidden rounded-2xl p-1.5 lg:grid lg:grid-cols-9 lg:gap-0"
      >
        {/* Desktop animated sliding active pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-1.5 left-1.5 hidden transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block"
          style={{
            width: `calc((100% - 12px) / ${STAGES.length})`,
            transform: `translateX(${active * 100}%)`,
          }}
        >
          <div className="relative h-full w-full rounded-xl bg-[var(--bg-elevated)] shadow-[var(--shadow-pill)]">
            <div className="absolute inset-x-3 top-0 h-[3px] rounded-b-full bg-[#1756d7]" />
          </div>
        </div>

        {STAGES.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.key}
              role="tab"
              id={`stage-${s.key}`}
              aria-selected={on}
              aria-controls="stage-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative z-10 flex min-w-0 flex-col items-start gap-1 rounded-xl px-3 py-3.5 text-left transition"
            >
              <span
                className={`font-mono text-[11px] font-semibold transition-colors duration-200 ${
                  on ? 'text-[var(--accent-cyan)]' : 'text-[var(--mut)]'
                }`}
              >
                {s.num}
              </span>
              <span
                className={`w-full truncate font-display text-[13px] font-semibold transition-colors duration-200 ${
                  on ? 'text-[var(--ink)]' : 'text-[var(--sub)]'
                }`}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ------------------------------------------------------------
          STAGE PANEL: animated stage crossfade + shadow-elevated rows
         ------------------------------------------------------------ */}
      <div
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={`stage-${stage.key}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="card-elevated mt-5 rounded-3xl p-5 sm:rounded-[28px] sm:p-8 lg:p-10"
      >
        <div
          key={stage.key}
          ref={swapRef}
          className="grid grid-cols-1 gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <div className="font-mono text-xs font-semibold text-[#1756d7]">
              Stage {stage.num} of 09
            </div>
            <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:mt-3 sm:text-[34px]">
              {stage.label}
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--sub)] sm:mt-3.5 sm:text-[15px]">
              {stage.context}
            </p>
            <div className="surface-well mt-5 flex gap-3.5 rounded-2xl p-4 sm:mt-6">
              <span
                aria-hidden="true"
                className="w-1 shrink-0 rounded-full bg-[#ffc502]"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                  Key operator question
                </p>
                <p className="mt-1 font-display text-sm font-medium leading-snug text-[var(--ink)] sm:text-[15px]">
                  {stage.operatorQuestion}
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center justify-between gap-2 pb-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)] sm:text-xs">
                {count} {count === 1 ? 'solution' : 'solutions'} at this stage
              </p>
              <Link
                href="/capabilities"
                className="shrink-0 whitespace-nowrap text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
              >
                View all 25 →
              </Link>
            </div>
            <ul className="space-y-2.5">
              {mainItems.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setQuick(s)}
                    className="row-elevated group flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left sm:gap-4"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[14.5px] font-semibold leading-snug text-[var(--ink)] transition group-hover:text-[var(--accent-cyan)] sm:truncate sm:text-[15px]">
                        {s.name}
                      </span>
                      {s.category && (
                        <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--mut)]">
                          <span>{s.category}</span>
                        </span>
                      )}
                      {layout.capabilities?.[s.id] && (
                        <span className="mt-1.5 block text-xs leading-snug text-[var(--sub)]">
                          Supporting capability: {layout.capabilities[s.id].join(', ')}
                        </span>
                      )}
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="pill-elevated flex h-8 w-8 items-center justify-center rounded-full text-[var(--mut)] transition-all duration-200 group-hover:bg-[#1756d7] group-hover:text-white">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {supportingItems.length > 0 && (
              <>
                <p className="pb-3 pt-6 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)] sm:text-xs">
                  Supporting accelerators
                </p>
                <ul className="space-y-2.5">
              {supportingItems.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setQuick(s)}
                    className="row-elevated group flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left sm:gap-4"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[14.5px] font-semibold leading-snug text-[var(--ink)] transition group-hover:text-[var(--accent-cyan)] sm:truncate sm:text-[15px]">
                        {s.name}
                      </span>
                      {s.category && (
                        <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--mut)]">
                          <span>{s.category}</span>
                        </span>
                      )}
                      {layout.capabilities?.[s.id] && (
                        <span className="mt-1.5 block text-xs leading-snug text-[var(--sub)]">
                          Supporting capability: {layout.capabilities[s.id].join(', ')}
                        </span>
                      )}
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="pill-elevated flex h-8 w-8 items-center justify-center rounded-full text-[var(--mut)] transition-all duration-200 group-hover:bg-[#1756d7] group-hover:text-white">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
                </ul>
              </>
            )}
          </div>
        </div>

        {/* Mobile bottom navigation stepper to move forward/backward */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4 lg:hidden">
          {active > 0 ? (
            <button
              type="button"
              onClick={() => setActive(active - 1)}
              className="pill-elevated inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--sub)] hover:text-[var(--ink)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{STAGES[active - 1].label}</span>
            </button>
          ) : (
            <span className="font-mono text-xs text-[var(--mut)]">Stage 01 of 09</span>
          )}

          {active < STAGES.length - 1 ? (
            <button
              type="button"
              onClick={() => setActive(active + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1756d7] px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#1a2953]"
            >
              <span>Next: {STAGES[active + 1].label}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="font-mono text-xs text-[var(--mut)]">Stage 09 of 09</span>
          )}
        </div>
      </div>
      {quick && <QuickViewModal item={quick} stageLabel={`Stage ${stage.num} · ${stage.label}`} onClose={() => setQuick(null)} />}
    </div>
  );
}
