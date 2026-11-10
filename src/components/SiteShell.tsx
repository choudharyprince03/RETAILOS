'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ScrollToTop from './ScrollToTop';

type Theme = 'slate' | 'daylight';
type OpenRequest = (capId?: string | null, type?: string) => void;

const RequestContext = createContext<OpenRequest>(() => {});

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
    setTheme((prev) => {
      const next: Theme = prev === 'slate' ? 'daylight' : 'slate';
      try {
        localStorage.setItem('moar_theme', next);
      } catch {
        /* ignore */
      }
      document.documentElement.setAttribute('data-theme', next);
      return next;
    });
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

  return (
    <RequestContext.Provider value={ctx}>
      <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink)] transition-colors">
        <SiteHeader
          currentPath={currentPath}
          onOpenConnect={openRequest}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="page-in relative z-10">{children}</main>

        <SiteFooter onOpenConnect={openRequest} />

        <ScrollToTop />
      </div>
    </RequestContext.Provider>
  );
}
