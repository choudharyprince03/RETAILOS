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
const CY = 270;
const RADIUS_TRACK = 200;
const RADIUS_TICKS_INNER = 188;
const RADIUS_TICKS_OUTER = 208;
const RADIUS_NODES = 238;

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
  const activeTrackPt = getCoords(activeAngle, RADIUS_TRACK);
  const activeNeedlePt = getCoords(activeAngle, RADIUS_TRACK - 22);

  // Active arc path from stage 0 (180°) to active stage
  const startPt = getCoords(180, RADIUS_TRACK);
  const activeArcPath =
    activeIndex === 0
      ? `M ${startPt.x} ${startPt.y} L ${startPt.x} ${startPt.y}`
      : `M ${startPt.x} ${startPt.y} A ${RADIUS_TRACK} ${RADIUS_TRACK} 0 0 1 ${activeTrackPt.x} ${activeTrackPt.y}`;

  // Gauge tick marks along the 180° arch
  const ticks = useMemo(() => {
    const list: {
      key: number;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      isMajor: boolean;
      stageIdx?: number;
    }[] = [];
    const step = 2.5; // 73 ticks
    for (let deg = 180; deg >= 0; deg -= step) {
      const stageIdx = STAGES.findIndex((_, idx) => Math.abs(getStageAngle(idx) - deg) < 0.1);
      const isMajor = stageIdx !== -1;
      const rIn = isMajor ? RADIUS_TICKS_INNER - 4 : RADIUS_TICKS_INNER;
      const rOut = isMajor ? RADIUS_TICKS_OUTER + 4 : RADIUS_TICKS_OUTER;
      const pIn = getCoords(deg, rIn);
      const pOut = getCoords(deg, rOut);
      list.push({
        key: deg,
        x1: pIn.x,
        y1: pIn.y,
        x2: pOut.x,
        y2: pOut.y,
        isMajor,
        stageIdx: isMajor ? stageIdx : undefined,
      });
    }
    return list;
  }, []);

  return (
    <section
      id="value-chain-dial"
      aria-label="Interactive retail value chain dial"
      className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-8 sm:py-22"
    >
      <ScrollReveal>
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-2)] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="moar-kicker">02 // End-to-End Retail Value Chain</span>
            <h2 className="mt-2.5 font-display text-2xl font-semibold leading-[1.14] tracking-tight text-[var(--ink)] sm:text-3xl lg:text-[38px]">
              Nine Connected Stages.{' '}
              <span className="serif-italic font-normal text-[var(--accent-cyan)]">
                One Playable Core.
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="max-w-md text-xs leading-relaxed text-[var(--sub)] sm:text-right sm:text-sm">
              Auto-cycle or scrub through nine connected retail stages.
            </p>
            <Link
              href="/how-it-works#value-chain"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
            >
              <span>Full Architecture</span>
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
              {isPlaying ? 'Live Dial · 3.8s' : 'Scrub Mode'}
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
        <div className="relative mx-auto mt-4 w-full max-w-[700px] select-none pt-2">
          {/* Subtle progress ring bar when playing */}
          {isPlaying && (
            <div className="absolute top-2 right-4 flex items-center gap-2 font-mono text-[10px] text-[var(--mut)]">
              <span>Next</span>
              <div className="h-1 w-12 overflow-hidden rounded-full bg-[var(--line)]">
                <div
                  className="h-full bg-[#1756d7] transition-all duration-75 ease-linear"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>
          )}

          <svg
            viewBox="0 0 680 320"
            className="w-full h-auto overflow-visible"
            role="region"
            aria-label="Semi-circular 9-stage retail value chain dial"
          >
            <defs>
              {/* Electric Blue to Gold Glow Gradient */}
              <linearGradient id="dialActiveGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1756d7" />
                <stop offset="60%" stopColor="#2968eb" />
                <stop offset="100%" stopColor="#ffc502" />
              </linearGradient>

              {/* Radial Beacon Glow */}
              <radialGradient id="beaconGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffc502" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#ffc502" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffc502" stopOpacity="0" />
              </radialGradient>

              {/* Hub Drop Shadow */}
              <filter id="hubShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity="0.18" />
              </filter>
            </defs>

            {/* 1. Background Inactive Arch Track */}
            <path
              d={`M ${startPt.x} ${startPt.y} A ${RADIUS_TRACK} ${RADIUS_TRACK} 0 0 1 ${getCoords(0, RADIUS_TRACK).x} ${getCoords(0, RADIUS_TRACK).y}`}
              fill="none"
              stroke="currentColor"
              className="text-[var(--line-2)]"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* 2. Precision Gauge Ticks */}
            {ticks.map((t) => (
              <line
                key={t.key}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke="currentColor"
                strokeWidth={t.isMajor ? 2.5 : 1}
                className={
                  t.isMajor
                    ? t.stageIdx !== undefined && t.stageIdx <= activeIndex
                      ? 'text-[#1756d7]'
                      : 'text-[var(--mut)]'
                    : 'text-[var(--line-2)]'
                }
                opacity={t.isMajor ? 0.9 : 0.35}
              />
            ))}

            {/* 3. Illuminated Active Arc Segment */}
            <path
              d={activeArcPath}
              fill="none"
              stroke="url(#dialActiveGradient)"
              strokeWidth="7"
              strokeLinecap="round"
              className="transition-all duration-300 ease-out"
            />

            {/* 4. Precision Indicator Needle */}
            <g className="transition-all duration-300 ease-out">
              {/* Needle Body */}
              <line
                x1={CX}
                y1={CY}
                x2={activeNeedlePt.x}
                y2={activeNeedlePt.y}
                stroke="#1756d7"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Glowing Beacon Head */}
              <circle
                cx={activeTrackPt.x}
                cy={activeTrackPt.y}
                r="18"
                fill="url(#beaconGlow)"
                className="animate-pulse"
              />
              <circle
                cx={activeTrackPt.x}
                cy={activeTrackPt.y}
                r="7"
                fill="#ffc502"
                stroke="#121B36"
                strokeWidth="2"
              />
            </g>

            {/* 5. Center Pivot Instrument Pod */}
            <g filter="url(#hubShadow)">
              <circle
                cx={CX}
                cy={CY}
                r="44"
                className="fill-[var(--bg-elevated)] stroke-[var(--line)]"
                strokeWidth="2"
              />
              <circle
                cx={CX}
                cy={CY}
                r="36"
                className="fill-[var(--surface-1)] stroke-[var(--line-2)]"
                strokeWidth="1"
              />
              {/* Active Stage Number in Pivot Hub */}
              <text
                x={CX}
                y={CY - 2}
                textAnchor="middle"
                className="fill-[var(--accent-cyan)] font-mono text-[20px] font-bold"
              >
                {activeStage.num}
              </text>
              <text
                x={CX}
                y={CY + 16}
                textAnchor="middle"
                className="fill-[var(--sub)] font-mono text-[9px] font-semibold uppercase tracking-wider"
              >
                STAGE
              </text>
            </g>

            {/* 6. Nine Interactive Stage Stations along Arch */}
            {STAGES.map((st, idx) => {
              const deg = getStageAngle(idx);
              const nodePt = getCoords(deg, RADIUS_NODES);
              const isActive = idx === activeIndex;
              const count = SOL.filter((s) => s.stages.includes(st.key)).length;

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
                  className="cursor-pointer outline-none group"
                >
                  {/* Interactive Target Area */}
                  <circle
                    cx={nodePt.x}
                    cy={nodePt.y}
                    r="24"
                    fill="transparent"
                  />

                  {/* Active Ring Halo */}
                  {isActive && (
                    <circle
                      cx={nodePt.x}
                      cy={nodePt.y}
                      r="20"
                      fill="#1756d7"
                      fillOpacity="0.12"
                      stroke="#ffc502"
                      strokeWidth="2"
                      strokeDasharray="2 2"
                      className="animate-spin"
                      style={{ transformOrigin: `${nodePt.x}px ${nodePt.y}px`, animationDuration: '8s' }}
                    />
                  )}

                  {/* Stage Disc */}
                  <circle
                    cx={nodePt.x}
                    cy={nodePt.y}
                    r={isActive ? 16 : 13}
                    className={`transition-all duration-200 ${
                      isActive
                        ? 'fill-[#1756d7] stroke-[#ffc502]'
                        : 'fill-[var(--surface-1)] stroke-[var(--line)] group-hover:fill-[var(--surface-2)] group-hover:stroke-[#1756d7]/50'
                    }`}
                    strokeWidth={isActive ? 2.5 : 1.5}
                  />

                  {/* Stage Number Text */}
                  <text
                    x={nodePt.x}
                    y={nodePt.y + 4}
                    textAnchor="middle"
                    className={`font-mono text-[11px] font-bold transition-colors select-none ${
                      isActive ? 'fill-white' : 'fill-[var(--sub)] group-hover:fill-[var(--ink)]'
                    }`}
                  >
                    {st.num}
                  </text>

                  {/* Stage Name Label */}
                  <text
                    x={nodePt.x}
                    y={
                      deg > 140
                        ? nodePt.y + 26
                        : deg < 40
                        ? nodePt.y + 26
                        : nodePt.y - 20
                    }
                    textAnchor="middle"
                    className={`font-display text-[11.5px] font-semibold select-none transition-colors ${
                      isActive
                        ? 'fill-[#1756d7] font-bold'
                        : 'fill-[var(--sub)] group-hover:fill-[var(--ink)]'
                    }`}
                  >
                    {st.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Quick Thumb-Scrub Bar (Perfect for mobile & quick jump) */}
        <div className="mt-2 flex items-center justify-between gap-1 px-1">
          {STAGES.map((st, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`scrub-${st.key}`}
                type="button"
                onClick={() => selectStage(idx)}
                className={`group flex flex-1 flex-col items-center gap-1.5 py-2 transition ${
                  isActive ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                }`}
              >
                <div
                  className={`h-1.5 w-full rounded-full transition-all ${
                    isActive ? 'bg-[#1756d7]' : 'bg-[var(--line)] group-hover:bg-[#1756d7]/40'
                  }`}
                />
                <span
                  className={`hidden font-mono text-[10px] sm:inline ${
                    isActive ? 'font-bold text-[#1756d7]' : 'text-[var(--mut)]'
                  }`}
                >
                  {st.num}
                </span>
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
                    STAGE {activeStage.num} // {activeStage.label.toUpperCase()}
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    {stageSolutions.length} {stageSolutions.length === 1 ? 'MODULE' : 'MODULES'}
                  </span>
                </div>

                <div className="mt-5 font-mono text-[10.5px] uppercase tracking-wider text-[#ffc502]">
                  Executive Question
                </div>
                <h3 className="serif-italic mt-2.5 text-xl font-normal leading-snug text-white sm:text-2xl">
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
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)]">
                    Capabilities in Stage {activeStage.num}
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

              {/* Bottom Quick Action */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-[var(--line)] text-xs text-[var(--sub)]">
                <span>Need this on live SKUs?</span>
                <button
                  type="button"
                  onClick={() => onOpenConnect && onOpenConnect(null, 'pilot')}
                  className="font-semibold text-[#1756d7] hover:underline"
                >
                  Scope pilot →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
