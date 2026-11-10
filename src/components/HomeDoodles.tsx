'use client';

import React from 'react';

/**
 * Delightful, high-craft retail doodles scattered across the home page background.
 * Handcrafted SVGs featuring commerce & retail motifs:
 * price tags, shopping carts, storefront awnings, hangers, sparkles,
 * loop-de-loop arrows, barcodes, paper airplanes, and playful squiggles.
 */

export function HeroDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Playful Loop-de-loop Arrow swooping toward the headline */}
      <div className="doodle-float-1 absolute -left-2 top-10 hidden text-[#1756d7]/35 sm:block lg:left-6 lg:top-14">
        <svg width="115" height="95" viewBox="0 0 115 95" fill="none" className="w-20 lg:w-28">
          <path
            d="M 12 76 C 32 80, 54 78, 60 58 C 66 38, 44 24, 34 38 C 24 52, 46 70, 70 64 C 88 60, 102 44, 108 22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
          <path
            d="M 98 18 L 109 20 L 107 31"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* 2. Sparkle Starburst ✦ above the hero headline (Gold) */}
      <div className="doodle-pulse-gold absolute left-[36%] top-8 hidden text-[#ffc502] sm:block lg:left-[41%] lg:top-14">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="currentColor">
          <path d="M 22 0 C 22 12, 22 22, 34 22 C 22 22, 22 22, 22 34 C 22 22, 22 22, 10 22 C 22 22, 22 12, 22 0 Z" opacity="0.9" />
          <circle cx="36" cy="8" r="2.5" opacity="0.65" />
          <circle cx="8" cy="34" r="1.8" opacity="0.5" />
        </svg>
      </div>

      {/* 3. Retail Price Tag Doodle (floating top-right above hero photo) */}
      <div className="doodle-float-2 absolute right-6 top-8 hidden text-[#1756d7]/40 md:block lg:right-20 lg:top-14">
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" className="w-18 lg:w-24">
          {/* Tag string loop */}
          <path
            d="M 46 14 C 42 4, 32 6, 28 12 C 24 18, 32 22, 38 22"
            stroke="#ffc502"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Tag body */}
          <path
            d="M 40 24 L 70 24 C 74 24, 78 28, 78 32 L 78 72 C 78 76, 74 80, 70 80 L 40 80 C 36 80, 32 76, 32 72 L 32 32 C 32 28, 36 24, 40 24 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="fill-[#1756d7]/[0.03]"
          />
          {/* Hole punch */}
          <circle cx="55" cy="34" r="3.2" stroke="currentColor" strokeWidth="2" />
          {/* Price lines */}
          <path d="M 42 48 L 68 48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 42 58 L 60 58" stroke="#ffc502" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 42 66 L 50 66" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 3" />
        </svg>
      </div>

      {/* 4. Doodle Wire Shopping Cart with Star (right side below hero photo) */}
      <div className="doodle-sway absolute -right-3 bottom-12 hidden text-[#1756d7]/35 lg:block lg:right-8 lg:bottom-16">
        <svg width="105" height="95" viewBox="0 0 105 95" fill="none" className="w-20 lg:w-26">
          {/* Cart handle & frame */}
          <path
            d="M 12 18 L 24 18 L 36 54 L 82 54 L 90 28 L 28 28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Wire grid */}
          <path d="M 42 28 L 46 54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 57 28 L 59 54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 72 28 L 72 54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 32 41 L 86 41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Wheels */}
          <circle cx="40" cy="67" r="5.5" stroke="#ffc502" strokeWidth="2.4" />
          <circle cx="76" cy="67" r="5.5" stroke="#ffc502" strokeWidth="2.4" />
          {/* Sparkle emerging from cart */}
          <path
            d="M 76 12 Q 76 20 84 20 Q 76 20 76 28 Q 76 20 68 20 Q 76 20 76 12 Z"
            fill="#ffc502"
            opacity="0.95"
          />
        </svg>
      </div>

      {/* 5. Minimalist Wavy Doodle Squiggle near bottom left */}
      <div className="doodle-float-3 absolute bottom-6 left-6 hidden text-[#ffc502] sm:block lg:left-12">
        <svg width="90" height="26" viewBox="0 0 90 26" fill="none">
          <path
            d="M 4 13 C 15 4, 20 22, 31 13 C 42 4, 47 22, 58 13 C 69 4, 74 22, 85 13"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 6. Playful Barcode doodle with scan beam */}
      <div className="doodle-float-2 absolute -left-2 bottom-24 hidden text-[#1756d7]/35 md:block lg:left-4">
        <svg width="74" height="56" viewBox="0 0 74 56" fill="none">
          <line x1="8" y1="10" x2="8" y2="44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="17" y1="10" x2="17" y2="44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="24" y1="10" x2="24" y2="44" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <line x1="35" y1="10" x2="35" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="10" x2="44" y2="44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="53" y1="10" x2="53" y2="44" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="62" y1="10" x2="62" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Laser beam */}
          <line x1="4" y1="27" x2="66" y2="27" stroke="#ffc502" strokeWidth="2.2" strokeDasharray="3 3" opacity="0.95" />
        </svg>
      </div>
    </div>
  );
}

export function HowItWorksDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Doodle Parcel / Delivery Box with tape flap (outer margin only so it never overlaps title) */}
      <div className="doodle-float-2 absolute left-3 top-5 hidden text-[#1756d7]/25 2xl:block">
        <svg width="78" height="78" viewBox="0 0 78 78" fill="none">
          {/* Cube isometric lines */}
          <path d="M 39 14 L 66 28 L 39 42 L 12 28 Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 12 28 L 12 52 L 39 66 L 39 42" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 66 28 L 66 52 L 39 66" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Tape stripe */}
          <path d="M 35 16 L 35 40" stroke="#ffc502" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 43 20 L 43 44" stroke="#ffc502" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>

      {/* 2. Hand-drawn curved connector dots across top right */}
      <div className="doodle-sway absolute right-4 top-6 hidden text-[#1756d7]/30 md:block lg:right-10">
        <svg width="100" height="70" viewBox="0 0 100 70" fill="none">
          <path
            d="M 10 50 Q 50 10 90 35"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <path d="M 80 24 L 92 35 L 78 42" stroke="#ffc502" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* 3. Gold sparkle in bottom gutter */}
      <div className="doodle-pulse-gold absolute right-1/3 bottom-3 hidden text-[#ffc502] sm:block">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor">
          <path d="M 13 0 Q 13 13 26 13 Q 13 13 13 26 Q 13 13 0 13 Q 13 13 13 0 Z" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
}

export function LifecycleDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Apparel Hanger Doodle (outer margin only so it never overlaps heading) */}
      <div className="doodle-float-1 absolute left-3 top-14 hidden text-[#1756d7]/25 2xl:block">
        <svg width="84" height="74" viewBox="0 0 84 74" fill="none">
          {/* Hook */}
          <path
            d="M 42 28 C 42 20, 50 18, 50 11 C 50 5, 42 3, 38 7 C 35 10, 38 13, 40 13"
            stroke="#ffc502"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Triangle Body */}
          <path
            d="M 42 28 L 15 47 C 13 48, 13 51, 15 52 L 69 52 C 71 51, 71 48, 69 47 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Trouser bar */}
          <line x1="20" y1="51" x2="64" y2="51" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      {/* 2. Storefront Canopy / Awning Doodle */}
      <div className="doodle-sway absolute right-4 top-14 hidden text-[#1756d7]/30 md:block lg:right-10">
        <svg width="95" height="65" viewBox="0 0 95 65" fill="none">
          {/* Top roof line */}
          <path d="M 12 18 L 84 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          {/* Scalloped canopy */}
          <path
            d="M 14 18 L 20 40 C 24 46, 28 46, 32 40 C 36 46, 40 46, 44 40 C 48 46, 52 46, 56 40 C 60 46, 64 46, 68 40 C 72 46, 76 46, 80 40 L 76 18"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="fill-[#1756d7]/[0.02]"
          />
          {/* Canopy stripes */}
          <path d="M 32 18 L 32 40" stroke="#ffc502" strokeWidth="2" />
          <path d="M 56 18 L 56 40" stroke="#ffc502" strokeWidth="2" />
        </svg>
      </div>

      {/* 3. Retail Location Pin with Radar Wave rings */}
      <div className="doodle-float-3 absolute bottom-6 right-8 hidden text-[#1756d7]/35 lg:block">
        <svg width="74" height="74" viewBox="0 0 74 74" fill="none">
          {/* Pin */}
          <path
            d="M 37 15 C 28 15, 22 21, 22 30 C 22 41, 37 55, 37 55 C 37 55, 52 41, 52 30 C 52 21, 46 15, 37 15 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="37" cy="29" r="4.5" fill="#ffc502" />
          {/* Signal rings */}
          <path d="M 16 30 A 21 21 0 0 1 58 30" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.6" />
          <path d="M 10 30 A 27 27 0 0 1 64 30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
