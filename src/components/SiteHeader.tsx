'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, ArrowRight, Menu, X } from 'lucide-react';
import { subscribeScroll } from './ScrollReveal';

interface SiteHeaderProps {
  currentPath: '/' | '/capabilities' | '/how-it-works' | '/contact';
  onOpenConnect: (capId?: string | null, type?: string) => void;
  theme: 'slate' | 'daylight';
  onToggleTheme: () => void;
}

const NAV = [
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/how-it-works', label: 'How It Works' },
] as const;

export default function SiteHeader({
  currentPath,
  onOpenConnect,
  theme,
  onToggleTheme,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    return subscribeScroll(() => {
      const y = window.scrollY;
      setScrolled(y > 6);
      return false;
    });
  }, []);

  return (
    <header
      className={`frosted-glass fixed inset-x-0 top-0 z-40 transition-shadow duration-300 ${
        scrolled ? 'shadow-[var(--soft-shadow)]' : 'shadow-none'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-8"
      >
        <div
          className="site-brand group flex shrink-0 items-center gap-2.5"
        >
          <Link
            href="/"
            aria-label="MOAR RetailOS home"
            className="flex items-center transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src="/moar-logo-white.png"
              alt="MOAR."
              className="moar-logo-white h-5 w-auto object-contain"
            />
            <img
              src="/moar-logo-dark.png"
              alt="MOAR."
              className="moar-logo-dark h-5 w-auto object-contain"
            />
          </Link>
          <Link href="/" aria-label="MOAR RetailOS home" className="flex items-center gap-2.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#ffc502] transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span className="rounded-full bg-[#1756d7]/10 px-2.5 py-0.5 font-display text-xs font-semibold tracking-tight text-[var(--accent-cyan)]">
              RetailOS
            </span>
          </Link>
        </div>

        <div className="surface-well hidden items-center gap-1 rounded-full p-1 md:flex">
          {NAV.map((item) => {
            const active = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-1.5 text-[13px] transition-all duration-250 ${
                  active
                    ? 'bg-[var(--bg-elevated)] font-semibold text-[var(--accent-cyan)] shadow-[var(--shadow-pill)]'
                    : 'font-medium text-[var(--sub)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle light or dark appearance"
            title="Toggle appearance"
            data-mode={theme}
            className="theme-toggle pill-elevated relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-[var(--sub)]"
          >
            <Sun className="theme-icon theme-sun h-4 w-4 text-[#d49b00]" />
            <Moon className="theme-icon theme-moon h-4 w-4 text-[#1756d7]" />
          </button>

          <button
            onClick={() => onOpenConnect(null, 'general')}
            className="btn-moar !hidden !h-10 !px-5 !text-[13px] md:!inline-flex"
          >
            <span>Contact us</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#ffc502] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="pill-elevated flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="menu-drop frosted-glass px-4 pb-5 pt-2.5 shadow-[var(--soft-shadow)] md:hidden">
          <div className="space-y-1.5">
            {NAV.map((item) => {
              const active = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition-all ${
                    active
                      ? 'bg-[var(--bg-elevated)] font-semibold text-[var(--accent-cyan)] shadow-[var(--shadow-pill)]'
                      : 'font-medium text-[var(--sub)] hover:bg-[var(--surface-1)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  <ArrowRight className={`h-4 w-4 transition-transform ${active ? 'opacity-100' : 'opacity-45'}`} />
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenConnect(null, 'general');
            }}
            className="btn-moar mt-3 !flex !h-11 !w-full !justify-between !px-5"
          >
            <span>Contact us</span>
            <ArrowRight className="h-4 w-4 text-[#ffc502]" />
          </button>
        </div>
      )}
    </header>
  );
}
