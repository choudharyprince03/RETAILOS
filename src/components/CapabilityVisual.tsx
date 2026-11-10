import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import type { GroupKey } from '@/data/capability-groups';

/** One compact, illustrative product visual per capability group — shadow-elevated, zero borders. */

const chip =
  'rounded-xl bg-[var(--bg-elevated)] px-3 py-2 shadow-[var(--shadow-xs)]';

function Header({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-semibold text-[var(--ink)]">{title}</span>
      <span className="rounded-full bg-[#1756d7]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-cyan)]">
        {tag}
      </span>
    </div>
  );
}

export default function CapabilityVisual({ group }: { group: GroupKey }) {
  return (
    <div
      aria-hidden="true"
      className="surface-well flex h-[188px] flex-col justify-between rounded-2xl p-4"
    >
      {group === 'store-space-planning' && (
        <>
          <Header title="Cluster A4 · Bay 2" tag="+11.4% / ft" />
          <div className="space-y-2">
            <div className="grid grid-cols-6 gap-1.5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  style={{ ['--i' as string]: n }}
                  className="loop flex h-8 items-center justify-center rounded-lg bg-[#1756d7] text-[10px] font-bold text-white shadow-[0_4px_10px_-2px_rgba(23,86,215,0.4)]"
                >
                  {n}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  style={{ ['--i' as string]: n + 6 }}
                  className="loop h-7 rounded-lg bg-[#ffc502] shadow-[0_4px_10px_-2px_rgba(255,197,2,0.4)]"
                />
              ))}
            </div>
          </div>
          <div className="text-[11px] text-[var(--sub)]">94% photo compliance</div>
        </>
      )}

      {group === 'catalogue-intelligence' && (
        <>
          <Header title="SKU enrichment" tag="98.4% filled" />
          <div className="grid grid-cols-2 gap-1.5">
            {[
              ['Fit', 'Relaxed'],
              ['Fabric', '55% Linen'],
              ['Category', 'Shirts'],
              ['Channels', 'Amazon'],
            ].map(([k, v], i) => (
              <div
                key={k}
                style={{ ['--i' as string]: i * 2 }}
                className={`${chip} loop flex items-center justify-between`}
              >
                <div>
                  <div className="text-[10px] text-[var(--mut)]">{k}</div>
                  <div className="text-[11px] font-semibold text-[var(--ink)]">{v}</div>
                </div>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              </div>
            ))}
          </div>
          <div className="text-[11px] text-[var(--sub)]">20+ fields populated</div>
        </>
      )}

      {group === 'location-intelligence' && (
        <>
          <Header title="3 km catchment" tag="Score 94" />
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ['High Street', '94', true],
              ['University', '86', false],
              ['West Mall', '71', false],
            ].map(([site, score, prime], i) => (
              <div
                key={site as string}
                style={{ ['--i' as string]: i * 2 }}
                className={`loop rounded-xl px-3 py-2 ${
                  prime
                    ? 'bg-[#1756d7] text-white shadow-[0_8px_18px_-4px_rgba(23,86,215,0.45)]'
                    : 'bg-[var(--bg-elevated)] shadow-[var(--shadow-xs)]'
                }`}
              >
                <div className={`truncate text-[10.5px] ${prime ? 'text-white/80' : 'text-[var(--sub)]'}`}>
                  {site}
                </div>
                <div className={`font-display text-lg font-bold ${prime ? 'text-[#ffc502]' : 'text-[var(--accent-cyan)]'}`}>
                  {score}
                </div>
              </div>
            ))}
          </div>
          <div className="text-[11px] text-[var(--sub)]">Ranked by expected payback</div>
        </>
      )}

      {group === 'ai-product-imagery' && (
        <>
          <Header title="Packshot to campaign" tag="48 hrs" />
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <div className={`${chip} text-center`}>
              <div className="text-[10px] text-[var(--mut)]">Input</div>
              <div className="text-[11px] font-semibold text-[var(--ink)]">1 packshot</div>
            </div>
            <span className="loop flex h-8 w-8 items-center justify-center rounded-full bg-[#ffc502] text-[#1a2953] shadow-[0_6px_14px_-2px_rgba(255,197,2,0.5)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="rounded-xl bg-[#1756d7] px-3 py-2 text-center text-white shadow-[0_8px_18px_-4px_rgba(23,86,215,0.42)]">
              <div className="text-[10px] text-[#ffc502]">Output</div>
              <div className="text-[11px] font-semibold text-white">4 formats</div>
            </div>
          </div>
          <div className="text-[11px] text-[var(--sub)]">1:1 · 4:5 · 9:16 · 16:9</div>
        </>
      )}

      {group === 'ai-assisted-selling' && (
        <>
          <Header title="Shopping assistant" tag="-22% returns" />
          <div className="space-y-1.5">
            <div className={`${chip} text-[11px] text-[var(--ink)]`}>
              &ldquo;A breathable navy blazer for a summer trip.&rdquo;
            </div>
            <div
              style={{ ['--i' as string]: 4 }}
              className="loop rounded-xl bg-[#1756d7] px-3 py-2 text-[11px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(23,86,215,0.42)]"
            >
              Linen blazer · 40R · In stock
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-[var(--sub)]">
            Grounded in live stock <ArrowRight className="h-3 w-3" />
          </div>
        </>
      )}
    </div>
  );
}
