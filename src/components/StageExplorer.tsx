'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight, ChevronDown, X } from 'lucide-react';
import { useRequest } from './SiteShell';
import { groupByKey, groupForSolution } from '@/data/capability-groups';
import { gsap } from '@/lib/gsap';
import { SOL, STAGES, STAGE_LAYOUT, byId, type StageEntry } from '@/data/retailos-data';

/** Where to put the visitor back when they return from a solution's full details. */
export const HOME_RETURN_KEY = 'moar-home-return';

/** Remember the selected stage and scroll position, in the session and in this page's address. */
function rememberStage(stageKey: string) {
  try {
    sessionStorage.setItem(HOME_RETURN_KEY, JSON.stringify({ stage: stageKey, y: window.scrollY }));
  } catch {
    /* storage unavailable: the address below still carries the stage */
  }
  window.history.replaceState(null, '', `/?stage=${stageKey}`);
}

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

const caps = 'text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--a-sub)]';

/** Compact summary popup. Deliberately lighter than the capabilities drawer. */
function QuickViewModal({
  item,
  stageLabel,
  stageKey,
  onClose,
}: {
  item: QuickView;
  stageLabel: string;
  stageKey: string;
  onClose: () => void;
}) {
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

  return createPortal(
    <div
      className="home backdrop-fade fixed inset-0 z-50 flex items-end justify-center p-0 backdrop-blur-sm sm:items-center sm:p-6"
      style={{ background: 'rgba(0,0,0,0.4)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-[var(--a-rule)] bg-[color-mix(in_srgb,var(--a-card)_92%,transparent)] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:rounded-[28px] sm:p-9"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="a-eyebrow">
              {stageLabel}
              {item.category ? ` · ${item.category}` : ''}
            </p>
            <h3 className="a-display mt-2 text-[30px]">{item.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--a-fill)] text-[var(--a-ink)] transition-transform hover:scale-105 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="a-sub mt-4 text-[16px] leading-relaxed">{item.summary}</p>

        {item.outcome && (
          <div className="a-rule mt-6 border-y py-4">
            <span className={caps}>{item.outcomeLabel ?? 'What it delivers'}</span>
            <p className="mt-2 text-[16px] font-semibold leading-relaxed">{item.outcome}</p>
          </div>
        )}

        {item.covers.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.covers.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--a-rule)] px-3 py-1.5 text-[13px] text-[var(--a-sub)]"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--a-blue)]" />
                {c}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              openRequest(item.group, 'general');
            }}
            className="a-btn a-btn-primary"
          >
            Contact us <ArrowRight className="h-[18px] w-[18px]" />
          </button>
          <Link
            href={item.href}
            onClick={() => rememberStage(stageKey)}
            className="text-[15px] font-medium text-[var(--a-blue)] hover:underline"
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
  const skipSwap = useRef(false);
  useEffect(() => {
    if (firstStage.current || skipSwap.current) {
      firstStage.current = false;
      skipSwap.current = false;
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

  // Coming back from a solution's full details (site link or browser Back): reopen the same
  // stage and put the page back where the visitor left it.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('stage');
    const idx = STAGES.findIndex((s) => s.key === key);
    if (idx < 0) return;
    if (idx !== 0) {
      skipSwap.current = true;
      setActive(idx);
    }
    let y: number | null = null;
    try {
      const saved = JSON.parse(sessionStorage.getItem(HOME_RETURN_KEY) ?? 'null');
      if (saved?.stage === key && typeof saved.y === 'number') y = saved.y;
    } catch {
      /* ignore */
    }
    const restore = () => {
      if (y !== null) window.scrollTo({ top: y, behavior: 'instant' });
      else document.getElementById('lifecycle')?.scrollIntoView({ behavior: 'instant' });
    };
    let cancelled = false;
    let userMoved = false;
    const stop = () => {
      userMoved = true;
    };
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    // Restore after this frame and once more after late layout (fonts, images), unless the visitor has moved.
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => !cancelled && restore()));
    const late = setTimeout(() => !cancelled && !userMoved && restore(), 350);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(late);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
    };
  }, []);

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
        href: `/capabilities?from=home&homeStage=${stage.key}#${g.key}`,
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
      href: `/capabilities?from=home&homeStage=${stage.key}#${sol.id}`,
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

  const n = STAGES.length;

  const rows = (items: typeof mainItems) => (
    <ul className="a-rule border-t">
      {items.map((s) => (
        <li key={s.id} className="a-rule border-b">
          <button
            type="button"
            onClick={() => setQuick(s)}
            className="group flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a-blue)]"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[19px] font-semibold leading-snug tracking-[-0.02em] transition-colors group-hover:text-[var(--a-blue)] sm:text-[21px]">
                {s.name}
              </span>
              {s.category && <span className="a-sub mt-0.5 block text-[14px]">{s.category}</span>}
              {layout.capabilities?.[s.id] && (
                <span className="a-sub mt-1.5 block text-[14px] leading-snug">
                  Supporting capability: {layout.capabilities[s.id].join(', ')}
                </span>
              )}
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--a-sub)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--a-blue)]" />
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      {/* ------------------------------------------------------------
          MOBILE & TABLET (< lg): segmented track + stepper
         ------------------------------------------------------------ */}
      <div className="lg:hidden">
        <div role="tablist" aria-label="Retail lifecycle stages (mobile)" className="grid grid-cols-9 gap-1.5">
          {STAGES.map((s, i) => (
            <button
              key={s.key}
              role="tab"
              type="button"
              id={`stage-mobile-${s.key}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => {
                setActive(i);
                setPickerOpen(false);
              }}
              aria-label={`Stage ${s.num}: ${s.label}`}
              className="flex h-9 items-center"
            >
              <span
                className={`block h-[3px] w-full rounded-full transition-colors duration-300 ${
                  i === active ? 'bg-[var(--a-blue)]' : i < active ? 'bg-[color-mix(in_srgb,var(--a-blue)_40%,transparent)]' : 'bg-[var(--a-rule)]'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-1">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setActive((i) => Math.max(0, i - 1));
                setPickerOpen(false);
              }}
              disabled={active === 0}
              aria-label="Previous stage"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--a-rule)] text-[var(--a-ink)] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen(!pickerOpen)}
              className="flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-1 text-center"
              aria-expanded={pickerOpen}
            >
              <span className="truncate text-[15px] font-semibold tracking-[-0.01em]">
                <span className="text-[var(--a-blue)]">{stage.num} · </span>
                {stage.label}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[var(--a-sub)] transition-transform duration-200 ${pickerOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setActive((i) => Math.min(n - 1, i + 1));
                setPickerOpen(false);
              }}
              disabled={active === n - 1}
              aria-label="Next stage"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--a-rule)] text-[var(--a-ink)] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {pickerOpen && (
            <div className="menu-drop mt-2 grid grid-cols-1 gap-1 rounded-[20px] border border-[var(--a-rule)] bg-[var(--a-card)] p-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.12)] sm:grid-cols-3">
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
                    className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition ${
                      isCurrent ? 'bg-[var(--a-fill)] font-semibold' : 'hover:bg-[var(--a-fill)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-[var(--a-blue)]">{s.num}</span>
                      <span className="text-[14px]">{s.label}</span>
                    </span>
                    {isCurrent && <span className="h-2 w-2 rounded-full bg-[var(--a-blue)]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------
          DESKTOP (>= lg): timeline of nine nodes on a progress line
         ------------------------------------------------------------ */}
      <div role="tablist" aria-label="Retail lifecycle stages" onKeyDown={onKey} className="relative hidden lg:block">
        <div aria-hidden="true" className="absolute top-[6px] h-px" style={{ left: 'calc(100% / 18)', right: 'calc(100% / 18)' }}>
          <div className="h-px w-full bg-[var(--a-rule)]" />
          <div
            className="absolute left-0 top-[-0.5px] h-[2px] rounded-full bg-[var(--a-blue)] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${(active / (n - 1)) * 100}%` }}
          />
        </div>
        <div className="relative grid grid-cols-9">
          {STAGES.map((s, i) => {
            const on = i === active;
            const done = i < active;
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
                className="group flex min-w-0 flex-col items-center gap-3.5 text-center focus-visible:outline-none"
              >
                <span
                  className={`block h-[13px] w-[13px] rounded-full border-2 transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-[var(--a-blue)] group-focus-visible:ring-offset-2 ${
                    on
                      ? 'scale-[1.5] border-[var(--a-blue)] bg-[var(--a-blue)] shadow-[0_0_0_5px_color-mix(in_srgb,var(--a-blue)_18%,transparent)]'
                      : done
                        ? 'border-[var(--a-blue)] bg-[var(--a-blue)]'
                        : 'border-[color-mix(in_srgb,var(--a-sub)_50%,transparent)] bg-[var(--a-bg)] group-hover:border-[var(--a-blue)]'
                  }`}
                />
                <span className="flex flex-col items-center gap-0.5">
                  <span className={`text-[12px] tabular-nums transition-colors duration-200 ${on ? 'text-[var(--a-blue)]' : 'text-[var(--a-sub)]'}`}>
                    {s.num}
                  </span>
                  <span
                    className={`w-full truncate text-[14px] tracking-[-0.01em] transition-colors duration-200 ${
                      on ? 'font-semibold text-[var(--a-ink)]' : 'font-medium text-[var(--a-sub)] group-hover:text-[var(--a-ink)]'
                    }`}
                  >
                    {s.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------
          STAGE PANEL: open layout, no card
         ------------------------------------------------------------ */}
      <div
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={`stage-${stage.key}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="mt-10 sm:mt-14 lg:mt-16"
      >
        <div key={stage.key} ref={swapRef} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <span
              aria-hidden="true"
              className="block select-none text-[96px] font-semibold leading-[0.85] tracking-[-0.06em] text-[var(--a-rule)] sm:text-[140px]"
            >
              {stage.num}
            </span>
            <div className="mt-3 sm:mt-4">
              <p className="a-eyebrow">Stage {stage.num} of 09</p>
              <h3 className="a-display mt-2 text-[44px] sm:text-[56px]">{stage.label}</h3>
              <p className="a-sub mt-4 text-[17px] leading-relaxed tracking-[-0.01em] sm:text-[19px]">{stage.context}</p>
            </div>
            <figure className="mt-8 border-l-2 border-[var(--a-blue)] pl-5">
              <figcaption className={caps}>Key operator question</figcaption>
              <blockquote className="mt-2 text-[20px] font-medium leading-snug tracking-[-0.02em] sm:text-[22px]">
                {stage.operatorQuestion}
              </blockquote>
            </figure>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:pt-4">
            <div className="flex items-center justify-between gap-2 pb-4">
              <p className={caps}>
                {count} {count === 1 ? 'solution' : 'solutions'} at this stage
              </p>
              <Link href="/capabilities" className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[var(--a-blue)] hover:underline">
                View all {SOL.length} →
              </Link>
            </div>
            {rows(mainItems)}
            {supportingItems.length > 0 && (
              <>
                <p className={`${caps} pb-4 pt-10`}>Supporting accelerators</p>
                {rows(supportingItems)}
              </>
            )}
          </div>
        </div>

        {/* Mobile bottom stepper */}
        <div className="a-rule mt-10 flex items-center justify-between gap-3 border-t pt-5 lg:hidden">
          {active > 0 ? (
            <button
              type="button"
              onClick={() => setActive(active - 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--a-rule)] px-4 py-2 text-[13px] font-medium text-[var(--a-sub)] active:scale-[0.97]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{STAGES[active - 1].label}</span>
            </button>
          ) : (
            <span className="a-sub text-[13px]">Stage 01 of 09</span>
          )}

          {active < n - 1 ? (
            <button
              type="button"
              onClick={() => setActive(active + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--a-blue)] px-4 py-2 text-[13px] font-medium text-white active:scale-[0.97]"
            >
              <span>Next: {STAGES[active + 1].label}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="a-sub text-[13px]">Stage 09 of 09</span>
          )}
        </div>
      </div>
      {quick && (
        <QuickViewModal
          item={quick}
          stageLabel={`Stage ${stage.num} · ${stage.label}`}
          stageKey={stage.key}
          onClose={() => setQuick(null)}
        />
      )}
    </div>
  );
}
