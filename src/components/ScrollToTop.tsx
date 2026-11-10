'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { subscribeScroll } from './ScrollReveal';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    return subscribeScroll(() => {
      const y = window.scrollY;
      setVisible(y > 320);
      return false;
    });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      className={`group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#1756d7] text-white shadow-[0_10px_24px_-4px_rgba(23,86,215,0.5),0_2px_6px_rgba(23,86,215,0.25)] ring-1 ring-white/20 transition-all duration-300 ease-out hover:bg-[#1a2953] hover:shadow-[0_14px_30px_-6px_rgba(26,41,83,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc502] focus-visible:ring-offset-2 active:scale-90 sm:bottom-8 sm:right-8 sm:h-12 sm:w-12 ${
        visible
          ? 'translate-y-0 scale-100 opacity-100 pointer-events-auto'
          : 'translate-y-3 scale-90 opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
