'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import {
  STAGES,
  SOL,
  BADGES,
  DOMAINS,
  StageKey,
  Solution,
} from '@/data/retailos-data';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';

interface ValueChainDialProps {
  onOpenConnect?: (capId?: string | null, type?: string) => void;
}

// Geometry constants for 180° semi-circular arch
const CX = 340;
const CY = 296;
const RADIUS_TRACK = 224;
const RADIUS_LABEL = 270;
const TRACK_WIDTH = 12;

export default function ValueChainDial({ onOpenConnect }: ValueChainDialProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const timerRef = useRef<number | null>(null);
  const progressTimerRef = useRef<number | null>(null);

  const activeStage = STAGES[activeIndex];

  // Modules matching active stage
  const stageSolutions = useMemo(() => {
    return SOL.filter((s) => s.stages.includes(activeStage.key));
  }, [activeStage.key]);

  // Up to 2 showcase modules for the preview card
  const previewModules = useMemo(() => {
    return stageSolutions.slice(0, 2);
  }, [stageSolutions]);

  // Auto-play timer loop (3.8s per stage)
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      setProgress(0);
      return;
    }

    const DWELL_MS = 3800;
    const TICK_MS = 50;
    let elapsed = 0;

    progressTimerRef.current = window.setInterval(() => {
      elapsed += TICK_MS;
      setProgress(Math.min(1, elapsed / DWELL_MS));
    }, TICK_MS);

    timerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
      elapsed = 0;
      setProgress(0);
    }, DWELL_MS);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [isPlaying, activeIndex]);

  const selectStage = (idx: number, pause = true) => {
    setActiveIndex(idx);
    setProgress(0);
    if (pause) {
      setIsPlaying(false);
      setUserInteracted(true);
    }
  };

  const stepNext = () => {
    selectStage((activeIndex + 1) % STAGES.length);
  };

  const stepPrev = () => {
    selectStage((activeIndex - 1 + STAGES.length) % STAGES.length);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
    setUserInteracted(true);
  };

  // Compute (x, y) for an angle along the arch (180° on left to 0° on right)
  const getCoords = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: +(CX + r * Math.cos(rad)).toFixed(2),
      y: +(CY - r * Math.sin(rad)).toFixed(2),
    };
  };

  // Angle for stage i (0..8)
  const getStageAngle = (idx: number) => {
    return 180 - idx * (180 / (STAGES.length - 1));
  };

  const activeAngle = getStageAngle(activeIndex);
  const nextAngle = getStageAngle(Math.min(activeIndex + 1, STAGES.length - 1));
  const liveAngle =
    isPlaying && activeIndex < STAGES.length - 1
      ? activeAngle + (nextAngle - activeAngle) * progress
      : activeAngle;

  // SVG arc along the dial from angle a1 to a2 (degrees, a1 >= a2)
  const arcPath = (a1: number, a2: number, r: number) => {
    const p1 = getCoords(a1, r);
    const p2 = getCoords(a2, r);
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 1 ${p2.x} ${p2.y}`;
  };

  const activeModuleCount = stageSolutions.length;

  return (
    <section
      id="value-chain-dial"
      aria-label="Interactive retail value chain dial"
      className="relative mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-14"
    >
      <ScrollReveal>
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-2)] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="moar-kicker">Value Chain</span>
            <h2 className="mt-2.5 font-display text-2xl font-semibold leading-[1.14] tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
              Nine Connected Stages.{' '}
              <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                One Playable Core.
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <Link
              href="/how-it-works#value-chain"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
            >
              <span>Explore 9 stages in detail</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Console Deck: Dial Pavilion + Stage Briefing Console */}
      <div className="apple-glass mt-8 overflow-hidden rounded-[28px] border border-[var(--line-2)] p-4 shadow-xl sm:p-8">
        {/* Top Control Rail */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4 text-xs">
          {/* Status Pill */}
          <div className="flex items-center gap-2">
            <span
              className={`flex h-2.5 w-2.5 items-center justify-center rounded-full ${
                isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-[#ffc502]'
              }`}
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--sub)]">
              {isPlaying ? 'Auto-Advancing' : 'Paused'}
            </span>
          </div>

          {/* Quick Player Bar */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous stage"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-1)] text-[var(--ink)] transition hover:bg-[var(--surface-2)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause playback' : 'Play dial'}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#1756d7] px-3 font-mono text-[11px] font-semibold text-white shadow-xs transition hover:bg-[#1a2953]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 fill-white" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-white" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next stage"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-1)] text-[var(--ink)] transition hover:bg-[var(--surface-2)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="mx-1 h-4 w-px bg-[var(--line)]" aria-hidden="true" />

            <button
              type="button"
              onClick={() => selectStage(0, false)}
              title="Reset to Stage 01 (Discover)"
              aria-label="Reset to Stage 01"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-1)] text-[var(--sub)] transition hover:text-[var(--ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* ====================================================================
            THE SEMI-CIRCULAR PLAYABLE DIAL (SVG)
            ==================================================================== */}
        <div className="relative mx-auto mt-6 w-full max-w-[820px] select-none">
          <svg
            viewBox="0 12 680 336"
            className="h-auto w-full overflow-visible"
            role="region"
            aria-label="Semi-circular 9-stage retail value chain dial"
          >
            <defs>
              <linearGradient
                id="dialActiveGradient"
                gradientUnits="userSpaceOnUse"
                x1="116"
                y1="296"
                x2="564"
                y2="296"
              >
                <stop offset="0%" stopColor="#1756d7" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <filter id="hubShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.14" />
              </filter>
            </defs>

            {/* Depth rings */}
            <path
              d={arcPath(180, 0, RADIUS_TRACK - 38)}
              fill="none"
              stroke="var(--line)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
            <path
              d={arcPath(180, 0, RADIUS_TRACK - 84)}
              fill="none"
              stroke="var(--line)"
              strokeWidth="1"
              opacity="0.6"
            />

            {/* Track */}
            <path
              d={arcPath(180, 0, RADIUS_TRACK)}
              fill="none"
              stroke="var(--line-2)"
              strokeWidth={TRACK_WIDTH}
              strokeLinecap="round"
            />

            {/* Completed progress */}
            {activeIndex > 0 && (
              <path
                d={arcPath(180, activeAngle, RADIUS_TRACK)}
                fill="none"
                stroke="url(#dialActiveGradient)"
                strokeWidth={TRACK_WIDTH}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            )}

            {/* Live countdown toward next stage */}
            {isPlaying && activeIndex < STAGES.length - 1 && progress > 0.02 && (
              <path
                d={arcPath(activeAngle, liveAngle, RADIUS_TRACK)}
                fill="none"
                stroke="#ffc502"
                strokeWidth={TRACK_WIDTH}
                strokeLinecap="round"
              />
            )}

            {/* Center readout */}
            <g key={activeStage.key} className="stage-content-transition">
              <text
                x={CX}
                y={CY - 52}
                textAnchor="middle"
                className="fill-[var(--mut)] font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
              >
                Stage
              </text>
              <text
                x={CX}
                y={CY - 6}
                textAnchor="middle"
                className="fill-[var(--ink)] font-display text-[56px] font-semibold tracking-tight"
              >
                {activeStage.num}
              </text>
              <text
                x={CX}
                y={CY + 22}
                textAnchor="middle"
                className="fill-[var(--accent-cyan)] font-display text-[17px] font-semibold"
              >
                {activeStage.label}
              </text>
              <text
                x={CX}
                y={CY + 42}
                textAnchor="middle"
                className="fill-[var(--sub)] font-mono text-[11px]"
              >
                {activeModuleCount} {activeModuleCount === 1 ? 'module' : 'modules'}
              </text>
            </g>

            {/* Nine stations */}
            {STAGES.map((st, idx) => {
              const deg = getStageAngle(idx);
              const nodePt = getCoords(deg, RADIUS_TRACK);
              const labelPt = getCoords(deg, RADIUS_LABEL);
              const isActive = idx === activeIndex;
              const isDone = idx < activeIndex;

              return (
                <g
                  key={st.key}
                  tabIndex={0}
                  role="button"
                  aria-label={`Select Stage ${st.num}: ${st.label}`}
                  aria-pressed={isActive}
                  onClick={() => selectStage(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectStage(idx);
                    }
                  }}
                  className="group cursor-pointer outline-none"
                >
                  <circle cx={nodePt.x} cy={nodePt.y} r="26" fill="transparent" />

                  {isActive && (
                    <circle
                      cx={nodePt.x}
                      cy={nodePt.y}
                      r="26"
                      fill="#1756d7"
                      fillOpacity="0.14"
                      className="animate-pulse"
                    />
                  )}

                  <circle
                    cx={nodePt.x}
                    cy={nodePt.y}
                    r={isActive ? 19 : 14}
                    strokeWidth={isActive ? 3 : 2}
                    className={`transition-all duration-300 group-focus-visible:stroke-[#ffc502] ${
                      isActive
                        ? 'fill-[#1756d7] stroke-[var(--bg-elevated)]'
                        : isDone
                        ? 'fill-[#1756d7] stroke-[var(--bg-elevated)]'
                        : 'fill-[var(--bg-elevated)] stroke-[var(--line-2)] group-hover:stroke-[#1756d7]'
                    }`}
                  />
                  <text
                    x={nodePt.x}
                    y={nodePt.y + 4}
                    textAnchor="middle"
                    className={`font-mono text-[11px] font-bold ${
                      isActive || isDone
                        ? 'fill-white'
                        : 'fill-[var(--sub)] group-hover:fill-[var(--ink)]'
                    }`}
                  >
                    {st.num}
                  </text>

                  <text
                    x={labelPt.x}
                    y={labelPt.y + 4}
                    textAnchor="middle"
                    className={`font-display text-[12.5px] transition-colors ${
                      isActive
                        ? 'fill-[var(--accent-cyan)] font-bold'
                        : 'fill-[var(--sub)] font-medium group-hover:fill-[var(--ink)]'
                    }`}
                  >
                    {st.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile thumb-scrub (dial labels get small on narrow screens) */}
        <div className="mt-3 flex items-center justify-between gap-1 px-1 sm:hidden">
          {STAGES.map((st, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`scrub-${st.key}`}
                type="button"
                onClick={() => selectStage(idx)}
                aria-label={`Stage ${st.num}: ${st.label}`}
                className="flex flex-1 items-center py-2"
              >
                <span
                  className={`h-1.5 w-full rounded-full transition-all ${
                    isActive ? 'bg-[#1756d7]' : 'bg-[var(--line-2)]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* ====================================================================
            STAGE BRIEFING CONSOLE (Matching User Screenshot Layout)
            ==================================================================== */}
        <div className="apple-glass mt-6 overflow-hidden rounded-[24px]">
          <div
            key={activeStage.key}
            className="stage-content-transition grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left 6 Cols: Deep Navy Briefing Panel */}
            <div className="moar-navy-stage flex flex-col justify-between p-6 text-white sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#ffc502] px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#121B36]">
                    Stage {activeStage.num} · {activeStage.label}
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    {stageSolutions.length} {stageSolutions.length === 1 ? 'module' : 'modules'}
                  </span>
                </div>

                <h3 className="serif-italic mt-6 text-xl font-normal leading-snug text-white sm:text-2xl">
                  &ldquo;{activeStage.operatorQuestion}&rdquo;
                </h3>
              </div>

              {/* Minimal Action Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/12 pt-4">
                <Link
                  href={`/capabilities?stage=${activeStage.key}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#ffc502] px-3.5 py-1.5 text-xs font-semibold text-[#121B36] transition hover:bg-[#ffe17d]"
                >
                  <span>Filter Catalog ({stageSolutions.length})</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>

                <Link
                  href="/how-it-works#value-chain"
                  className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white transition"
                >
                  <span>Architecture Detail</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Right 6 Cols: Minimal Capability Snapshot */}
            <div className="bg-[var(--glass-card)] p-5 sm:p-7 lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line-2)] pb-3">
                  <span className="font-display text-sm font-semibold text-[var(--ink)]">
                    {activeStage.label} Modules
                  </span>
                  <Link
                    href={`/capabilities?stage=${activeStage.key}`}
                    className="font-mono text-[11px] font-semibold text-[var(--accent-cyan)] hover:underline"
                  >
                    View all {stageSolutions.length}
                  </Link>
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {previewModules.map((s) => (
                    <Link
                      key={s.id}
                      href={`/capabilities#${s.id}`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--line-2)] bg-[var(--surface-1)]/70 px-4 py-3 transition-all hover:border-[#1756d7]/40 hover:bg-[var(--bg-elevated)]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-xs font-bold text-[var(--ink)] truncate group-hover:text-[var(--accent-cyan)] transition-colors">
                            {s.name}
                          </span>
                          <span className={`bdg ${s.badge}`}>
                            {BADGES[s.badge]}
                          </span>
                        </div>
                        <div className="mt-1 text-[11.5px] text-[var(--sub)] truncate">
                          {s.outcome}
                        </div>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                        <span>Open</span>
                        <ArrowUpRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Bottom Scoped Pilot Button */}
              <div className="mt-4 flex items-center justify-end pt-3 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => onOpenConnect && onOpenConnect(null, 'pilot')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1756d7] hover:underline"
                >
                  <span>Scope a live pilot</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
