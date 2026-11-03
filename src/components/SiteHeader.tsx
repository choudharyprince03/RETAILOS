'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Sun, Moon, ArrowRight, Command, Menu, X } from 'lucide-react';
import { SOL } from '@/data/retailos-data';

interface SiteHeaderProps {
  currentPath: '/' | '/capabilities' | '/how-it-works';
  onOpenPalette: () => void;
  onOpenConnect: (capId?: string | null, type?: string) => void;
  theme: 'slate' | 'daylight';
  onToggleTheme: () => void;
  onHeroSky?: boolean;
}

export default function SiteHeader({
  currentPath,
  onOpenPalette,
  onOpenConnect,
  theme,
  onToggleTheme,
  onHeroSky = false,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [isMac, setIsMac] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0);
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHomeSky = currentPath === '/' && onHeroSky && !scrolled;

  return (
    <>
      <div
        className="scroll-blur-top"
        data-active={scrolled && !isHomeSky}
        aria-hidden="true"
      />
      <header
        className={`fixed inset-x-0 z-40 mx-auto max-w-[1260px] transition-all duration-300 ${
          scrolled ? 'top-3 px-4 sm:px-8' : 'top-5 px-5 sm:top-8 sm:px-11'
        }`}
      >
      <nav
        aria-label="Primary"
        className="flex items-center justify-between gap-2"
      >
        {/* Left Brand Lockup + Navigation Links */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            aria-label="MOAR RetailOS home"
            data-on-hero={isHomeSky}
            className={`site-brand group flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-left transition-all sm:gap-2.5 sm:py-2 ${
              scrolled || !isHomeSky ? 'apple-nav-pill px-3.5 sm:px-4' : ''
            }`}
          >
            <img
              src="/moar-logo-white.png"
              alt="MOAR."
              className="moar-logo-white h-4 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-5"
            />
            <img
              src="/moar-logo-dark.png"
              alt="MOAR."
              className="moar-logo-dark h-4 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-5"
            />
            <span
              className={`hidden h-4 w-px min-[420px]:inline-block ${
                isHomeSky ? 'bg-white/30' : 'bg-[var(--line-2)]'
              }`}
              aria-hidden="true"
            />
            <span
              className={`hidden font-display text-[13px] font-semibold tracking-tight min-[420px]:inline sm:text-sm ${
                isHomeSky ? 'text-[#ffc502]' : 'text-[var(--accent-cyan)]'
              }`}
            >
              RetailOS
            </span>
          </Link>

          {/* Clean Segment Navigation: Capabilities & How It Works */}
          <div
            className={`hidden items-center gap-1 rounded-full p-1 md:flex ${
              scrolled || !isHomeSky
                ? 'apple-nav-pill'
                : 'border border-white/16 bg-white/10 backdrop-blur-md'
            }`}
          >
            <Link
              href="/capabilities"
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                currentPath === '/capabilities'
                  ? 'bg-[#1756d7] text-white shadow-xs'
                  : isHomeSky
                  ? 'text-white/80 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--sub)] hover:bg-[var(--surface-1)] hover:text-[var(--ink)]'
              }`}
            >
              Capabilities
            </Link>
            <Link
              href="/how-it-works"
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                currentPath === '/how-it-works'
                  ? 'bg-[#1756d7] text-white shadow-xs'
                  : isHomeSky
                  ? 'text-white/80 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--sub)] hover:bg-[var(--surface-1)] hover:text-[var(--ink)]'
              }`}
            >
              How It Works
            </Link>
          </div>
        </div>

        {/* Right Pill Control Dock */}
        <div
          data-scrolled={scrolled || !isHomeSky}
          className="dpd-nav-dock flex items-center gap-1 rounded-full p-1 sm:gap-1.5 sm:p-1.5"
        >
          {/* Desktop ⌘K Search Pill */}
          <button
            onClick={onOpenPalette}
            aria-label="Search capabilities"
            aria-keyshortcuts="Meta+K Control+K"
            className="dpd-nav-item group hidden h-9 w-[200px] items-center gap-2 rounded-full px-3 text-left md:flex lg:w-[220px]"
          >
            <Search className="h-3.5 w-3.5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" />
            <span className="flex-1 truncate text-xs opacity-85">
              Search...
            </span>
            <span className="flex items-center gap-0.5">
              <kbd className="kbd">{isMac ? <Command className="h-2.5 w-2.5" /> : 'Ctrl'}</kbd>
              <kbd className="kbd">K</kbd>
            </span>
          </button>

          {/* Mobile Search Pill */}
          <button
            onClick={onOpenPalette}
            aria-label="Search capabilities"
            className="dpd-nav-item flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9 md:hidden"
          >
            <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          {/* Theme Switch Pill */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle light or dark appearance"
            title="Toggle appearance"
            className="dpd-nav-item theme-toggle relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full sm:h-9 sm:w-9"
            data-mode={theme}
          >
            <Sun className="theme-icon theme-sun h-3.5 w-3.5 text-[#d49b00] sm:h-4 sm:w-4" />
            <Moon className="theme-icon theme-moon h-3.5 w-3.5 text-[#1756d7] sm:h-4 sm:w-4" />
          </button>

          {/* Connect Pill Button */}
          <button
            onClick={() => onOpenConnect(null, 'general')}
            className="btn-shine inline-flex h-8 items-center gap-1.5 rounded-full bg-[#1756d7] px-3.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#1a2953] sm:h-9 sm:px-4"
          >
            <span>Connect</span>
            <ArrowRight className="h-3 w-3 text-[#ffc502] sm:h-3.5 sm:w-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="dpd-nav-item flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            ) : (
              <Menu className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="apple-glass mt-2 flex flex-col gap-1 rounded-2xl border border-[var(--line-2)] p-2 shadow-2xl backdrop-blur-2xl md:hidden">
          <Link
            href="/capabilities"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between rounded-xl px-4 py-3 text-xs font-semibold transition ${
              currentPath === '/capabilities'
                ? 'bg-[#1756d7] text-white'
                : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
            }`}
          >
            <span>Capabilities</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-60" />
          </Link>
          <Link
            href="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between rounded-xl px-4 py-3 text-xs font-semibold transition ${
              currentPath === '/how-it-works'
                ? 'bg-[#1756d7] text-white'
                : 'text-[var(--ink)] hover:bg-[var(--surface-1)]'
            }`}
          >
            <span>How It Works</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-60" />
          </Link>
        </div>
      )}
    </header>
  </>
);
}
