'use client';

import React, {
  createContext,
  useRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { flushSync } from 'react-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ScrollToTop from './ScrollToTop';
import { filmByKey, type Film } from '@/data/films';

// Loaded with the page (not on demand) so the player mounts inside the visitor's tap and phones
// allow playback with sound. The video file itself is still only requested when a film opens.
import FilmOverlay from './FilmOverlay';

import { gsap, useGSAP } from '@/lib/gsap';

/** The first page load has no transition; every later route mount fades and rises in. */
let firstMount = true;

type Theme = 'slate' | 'daylight';
type OpenRequest = (capId?: string | null, type?: string) => void;

const RequestContext = createContext<OpenRequest>(() => {});
const FilmContext = createContext<(key: string) => void>(() => {});

/** Open a solution film in the cinematic overlay from anywhere inside <SiteShell>. */
export const useFilm = () => useContext(FilmContext);

/**
 * Start an enquiry from anywhere inside <SiteShell>. There is one contact
 * page; this sends the visitor there with the request type and, optionally,
 * the capability they were looking at.
 */
export const useRequest = () => useContext(RequestContext);

interface SiteShellProps {
  currentPath: '/' | '/capabilities' | '/how-it-works' | '/contact';
  children: React.ReactNode;
}

export default function SiteShell({ currentPath, children }: SiteShellProps) {
  const router = useRouter();
  const mainRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (firstMount) {
        firstMount = false;
        return;
      }
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          mainRef.current,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
        );
      });
      return () => mm.revert();
    },
    { scope: mainRef }
  );
  const [theme, setTheme] = useState<Theme>('daylight');

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('theme');
      const saved = (q || localStorage.getItem('moar_theme')) as Theme | null;
      if (saved === 'slate' || saved === 'daylight') {
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch {
      /* storage unavailable: keep default theme */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = document.documentElement.getAttribute('data-theme') === 'slate' ? 'daylight' : 'slate';
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.setAttribute('data-theme', next);
    };
    try {
      localStorage.setItem('moar_theme', next);
    } catch {
      /* ignore */
    }
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition) {
      // Whole page crossfades from the old theme to the new one.
      doc.startViewTransition(apply);
    } else {
      // Fallback: colours ease for a moment, then the helper class is removed.
      root.classList.add('theme-fade');
      apply();
      window.setTimeout(() => root.classList.remove('theme-fade'), 450);
    }
  }, []);

  const openRequest = useCallback<OpenRequest>(
    (capId = null, type = 'pilot') => {
      const qs = new URLSearchParams();
      if (type) qs.set('type', type);
      if (capId) qs.set('interest', capId);
      router.push(`/contact?${qs.toString()}`);
    },
    [router]
  );

  const ctx = useMemo(() => openRequest, [openRequest]);
  const [film, setFilm] = useState<Film | null>(null);
  const openFilm = useCallback((key: string) => setFilm(filmByKey(key)), []);

  return (
    <RequestContext.Provider value={ctx}>
      <FilmContext.Provider value={openFilm}>
      <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink)] transition-colors">
        <SiteHeader
          currentPath={currentPath}
          onOpenConnect={openRequest}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main ref={mainRef} className="relative z-10">{children}</main>

        <SiteFooter onOpenConnect={openRequest} />

        <ScrollToTop />
        {film && <FilmOverlay key={film.key} film={film} onClose={() => setFilm(null)} />}
      </div>
      </FilmContext.Provider>
    </RequestContext.Provider>
  );
}
