'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronsLeftRight } from 'lucide-react';
import type { GroupKey } from '@/data/capability-groups';

/** One photographic visual per capability group. Replaces the abstract mock panels. */

type Img = { src: string; alt: string; pos?: string };

const SIZES = '(min-width: 1024px) 480px, (min-width: 640px) 90vw, 100vw';

const tabBtn = (on: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
    on
      ? 'border-[var(--a-ink)] bg-[var(--a-ink)] text-[var(--a-bg)]'
      : 'border-[var(--a-rule)] text-[var(--a-sub)] hover:bg-[var(--a-fill)]'
  }`;

const glass =
  'rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md';

function Tabs({
  items,
  value,
  onChange,
  label,
}: {
  items: string[];
  value: number;
  onChange: (i: number) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="mb-3 flex flex-wrap gap-2">
      {items.map((t, i) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={value === i}
          onClick={() => onChange(i)}
          className={tabBtn(value === i)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------------------------------- before / after */

type Pair = {
  tab: string;
  before: Img;
  after: Img;
  beforeLabel: string;
  afterLabel: string;
};

function Compare({
  pairs,
  aspect,
  hint,
}: {
  pairs: Pair[];
  aspect: string;
  hint: string;
}) {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div>
      {pairs.length > 1 && (
        <Tabs items={pairs.map((p) => p.tab)} value={idx} onChange={setIdx} label="Example" />
      )}
      <div
        ref={box}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && move(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        style={{ touchAction: 'pan-y' }}
        className={`relative ${aspect} cursor-ew-resize select-none overflow-hidden rounded-2xl bg-[var(--a-fill)]`}
      >
        {pairs.map((p, i) => (
          <div
            key={p.tab}
            aria-hidden={i !== idx}
            className={`absolute inset-0 transition-opacity duration-300 ${
              i === idx ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={p.after.src}
              alt={i === idx ? p.after.alt : ''}
              fill
              sizes={SIZES}
              draggable={false}
              className="object-cover"
              style={{ objectPosition: p.after.pos }}
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Image
                src={p.before.src}
                alt={i === idx ? p.before.alt : ''}
                fill
                sizes={SIZES}
                draggable={false}
                className="object-cover"
                style={{ objectPosition: p.before.pos }}
              />
            </div>
            <span className={`${glass} absolute left-3 top-3`}>{p.beforeLabel}</span>
            <span className={`${glass} absolute right-3 top-3`}>{p.afterLabel}</span>
          </div>
        ))}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(8,18,52,0.45)]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1756d7] shadow-[0_8px_20px_-4px_rgba(8,18,52,0.45)]">
            <ChevronsLeftRight className="h-4 w-4" />
          </span>
        </div>

        {/* Keyboard access */}
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Reveal before and after"
          className="sr-only"
        />
      </div>
      <p className="mt-3 px-1 text-[11px] text-[var(--mut)]">{hint}</p>
    </div>
  );
}

/* ---------------------------------------------------------- tab gallery */

type Slide = {
  tab: string;
  img: Img;
  title: string;
  tag: string;
  pins?: { x: number; y: number; label: string; score: string; prime?: boolean }[];
};

function Gallery({ slides, aspect, label }: { slides: Slide[]; aspect: string; label: string }) {
  const [idx, setIdx] = useState(0);
  return (
    <div>
      <Tabs items={slides.map((s) => s.tab)} value={idx} onChange={setIdx} label={label} />
      <div className={`relative ${aspect} overflow-hidden rounded-2xl bg-[var(--a-fill)]`}>
        {slides.map((s, i) => (
          <div
            key={s.tab}
            role="tabpanel"
            aria-hidden={i !== idx}
            className={`absolute inset-0 transition-opacity duration-300 ${
              i === idx ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={s.img.src}
              alt={i === idx ? s.img.alt : ''}
              fill
              sizes={SIZES}
              className="object-cover"
              style={{ objectPosition: s.img.pos }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B132B]/55 to-transparent"
            />
            {s.pins?.map((p) => (
              <span
                key={p.label}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-[0_6px_16px_-4px_rgba(8,18,52,0.5)] ${
                  p.prime ? 'bg-[#1756d7] text-white' : 'bg-white/95 text-[#0B132B]'
                }`}
              >
                {p.label}
                <b className={p.prime ? 'text-[#ffc502]' : 'text-[#1756d7]'}>{p.score}</b>
              </span>
            ))}
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white drop-shadow">{s.title}</span>
              <span className={glass}>{s.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ catalogue */

const ATTRS = [
  ['Fit', 'Slim'],
  ['Fabric', 'Oxford cotton'],
  ['Category', 'Shirts'],
  ['Colour', 'Sky blue'],
] as const;

function Catalogue() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--a-fill)]">
      <Image
        src="/images/shirt-packshot.jpg"
        alt="Sky blue Oxford shirt packshot on a cream background"
        fill
        sizes={SIZES}
        className="object-cover"
        style={{ objectPosition: '50% 28%' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B132B]/60 to-transparent"
      />
      <div className="absolute left-3 top-3 flex items-center gap-2">
        <span className={glass}>SKU enrichment</span>
        <span className="rounded-full bg-[#1756d7] px-2.5 py-1 text-[11px] font-semibold text-white">
          98.4% filled
        </span>
      </div>
      <ul className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-1.5">
        {ATTRS.map(([k, v]) => (
          <li
            key={k}
            className="rounded-xl bg-white/92 px-3 py-1.5 shadow-[0_4px_14px_-4px_rgba(8,18,52,0.35)] backdrop-blur-sm"
          >
            <div className="text-[10px] text-[#64748b]">{k}</div>
            <div className="text-[11px] font-semibold text-[#0B132B]">{v}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------- export */

export default function CapabilityMedia({ group }: { group: GroupKey }) {
  switch (group) {
    case 'store-space-planning':
      return (
        <Compare
          aspect="aspect-[4/3]"
          hint="Illustrative renders. Drag to compare the current layout with an optimised plan."
          pairs={[
            {
              tab: 'Grocery',
              beforeLabel: 'Current layout',
              afterLabel: 'Optimised plan',
              before: { src: '/images/grocery-before.jpg', alt: 'Grocery store with gaps on shelves and an empty display bin' },
              after: { src: '/images/grocery-after.jpg', alt: 'Same grocery store with full shelves and a stocked display bin' },
            },
            {
              tab: 'Fashion',
              beforeLabel: 'Current layout',
              afterLabel: 'Optimised plan',
              before: { src: '/images/fashion-before.jpg', alt: 'Fashion store with a sparse shelving wall and a folded-knit table' },
              after: { src: '/images/fashion-after.jpg', alt: 'Same fashion store with denim stacked on shelves and on the table' },
            },
          ]}
        />
      );

    case 'catalogue-intelligence':
      return <Catalogue />;

    case 'location-intelligence':
      return (
        <Gallery
          label="Site view"
          aspect="aspect-[4/3]"
          slides={[
            {
              tab: 'Catchment',
              img: { src: '/images/aerial-catchment.jpg', alt: 'Aerial view of a city centre split by a canal, with shops, offices and a park', pos: '45% 50%' },
              title: '3 km catchment',
              tag: 'Score 94',
              pins: [
                { x: 52, y: 44, label: 'High Street', score: '94', prime: true },
                { x: 18, y: 28, label: 'University', score: '86' },
                { x: 74, y: 76, label: 'West Mall', score: '71' },
              ],
            },
            {
              tab: 'Highway site',
              img: { src: '/images/aerial-highway-site.jpg', alt: 'Aerial view of a large retail store with a car park beside a motorway junction', pos: '60% 65%' },
              title: 'Drive-time access',
              tag: 'Ranked by payback',
            },
            {
              tab: 'Site view',
              img: { src: '/images/storefront.jpg', alt: 'Large retail store with a navy sign panel and a landscaped car park', pos: '50% 60%' },
              title: 'Candidate site',
              tag: 'Shortlisted',
            },
          ]}
        />
      );

    case 'ai-product-imagery':
      return (
        <Compare
          aspect="aspect-[4/5]"
          hint="From one flat packshot to an on-model image. Drag to compare."
          pairs={[
            {
              tab: 'Oxford shirt',
              beforeLabel: 'Packshot',
              afterLabel: 'On model',
              before: { src: '/images/shirt-packshot.jpg', alt: 'Flat packshot of a sky blue Oxford shirt' },
              after: { src: '/images/shirt-model-studio.jpg', alt: 'Model wearing the sky blue Oxford shirt against a cream backdrop' },
            },
            {
              tab: 'Tweed jacket',
              beforeLabel: 'Packshot',
              afterLabel: 'On model',
              before: { src: '/images/jacket-packshot.jpg', alt: 'Cream tweed jacket with gold buttons on a mannequin' },
              after: { src: '/images/jacket-model.jpg', alt: 'Model wearing the cream tweed jacket outdoors' },
            },
          ]}
        />
      );

    case 'ai-assisted-selling':
      return (
        <Gallery
          label="Live channel"
          aspect="aspect-[4/3]"
          slides={[
            {
              tab: 'Whatnot',
              img: { src: '/images/live-whatnot.jpg', alt: 'Concept preview of an AI avatar presenting a leather tote in a live stream on Whatnot', pos: '50% 50%' },
              title: 'Live on Whatnot',
              tag: 'AI avatar',
            },
            {
              tab: 'Facebook',
              img: { src: '/images/live-facebook.jpg', alt: 'Concept preview of an AI avatar presenting an Oxford shirt in a Facebook live video', pos: '30% 50%' },
              title: 'Live on Facebook',
              tag: 'AI avatar',
            },
            {
              tab: 'Studio',
              img: { src: '/images/live-studio.jpg', alt: 'Presenter showing a leather tote bag to a phone camera while a team member works at a desk', pos: '30% 50%' },
              title: 'Behind the scenes',
              tag: 'Studio setup',
            },
          ]}
        />
      );
  }
}
