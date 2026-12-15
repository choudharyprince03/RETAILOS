'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Captions,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { filmUrls, type Film } from '@/data/films';

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

/** The 480p file for small screens, data-saver mode and slow connections; 720p otherwise. */
function pickSource(f: Film) {
  const u = filmUrls(f);
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  const slow = nav.connection?.saveData || /^(slow-2g|2g|3g)$/.test(nav.connection?.effectiveType ?? '');
  return slow || window.innerWidth < 820 ? u.src480 : u.src720;
}

const ctl =
  'flex h-10 w-10 [@media(max-height:520px)]:h-8 [@media(max-height:520px)]:w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white';

/**
 * Cinematic film overlay. The video file is only requested when this mounts (after a click), as
 * metadata first, and is released again on close.
 */
export default function FilmOverlay({ film, onClose }: { film: Film; onClose: () => void }) {
  const urls = filmUrls(film);
  const shell = useRef<HTMLDivElement | null>(null);
  const frame = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);
  const trackEl = useRef<HTMLTrackElement | null>(null);
  const nativeFull = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [src] = useState(() => pickSource(film));
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [full, setFull] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [cue, setCue] = useState('');

  /* ---------- controls actions ---------- */
  const toggle = useCallback(() => {
    const v = video.current;
    if (!v) return;
    if (v.ended) v.currentTime = 0;
    if (v.paused) void v.play().catch(() => {});
    else v.pause();
  }, []);

  const seekBy = useCallback((d: number) => {
    const v = video.current;
    if (v) v.currentTime = Math.min(Math.max(0, v.currentTime + d), v.duration || 0);
  }, []);

  const toggleFull = useCallback(() => {
    const el = frame.current;
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el || !v) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el.requestFullscreen) void el.requestFullscreen();
    else v.webkitEnterFullscreen?.(); // iPhone Safari: native player
  }, []);

  const toggleMute = useCallback(() => {
    const v = video.current;
    if (v) v.muted = !v.muted;
  }, []);

  /* ---------- lifecycle: autoplay on open (still inside the tap, so sound is allowed), release on close ---------- */
  useLayoutEffect(() => {
    const v = video.current;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    if (v) void v.play().catch(() => setWaiting(false));
    return () => {
      document.body.style.overflow = prevOverflow;
      if (v) {
        v.pause();
        v.removeAttribute('src');
        v.load(); // drop the buffer
      }
      if (document.fullscreenElement) void document.exitFullscreen();
      if (hideTimer.current) clearTimeout(hideTimer.current);
      prevFocus?.focus?.();
    };
  }, []);

  /* Captions are drawn in their own strip below the picture, so they never cover text in the film.
     The browser's own caption rendering stays hidden, except in the iPhone's native full screen player. */
  const captionsRef = useRef(captions);
  captionsRef.current = captions;
  const hideNativeCaptions = useCallback(() => {
    const t = trackEl.current?.track;
    if (t && !nativeFull.current) t.mode = 'hidden';
  }, []);

  useEffect(() => {
    const t = trackEl.current?.track;
    const v = video.current;
    if (!t || !v) return;
    hideNativeCaptions();
    const read = () => {
      const list = t.activeCues;
      const text = list && list.length ? Array.from(list, (c) => (c as VTTCue).text).join('\n') : '';
      setCue(text.replace(/<[^>]+>/g, '').replace(/\s*\n\s*/g, ' ').trim());
    };
    read();
    t.addEventListener('cuechange', read);
    v.textTracks.addEventListener('addtrack', hideNativeCaptions);
    v.textTracks.addEventListener('change', hideNativeCaptions);
    // iPhone full screen uses the system player, which can only show captions over the picture.
    const begin = () => {
      nativeFull.current = true;
      t.mode = captionsRef.current ? 'showing' : 'hidden';
    };
    const end = () => {
      nativeFull.current = false;
      t.mode = 'hidden';
    };
    v.addEventListener('webkitbeginfullscreen', begin);
    v.addEventListener('webkitendfullscreen', end);
    return () => {
      t.removeEventListener('cuechange', read);
      v.textTracks.removeEventListener('addtrack', hideNativeCaptions);
      v.textTracks.removeEventListener('change', hideNativeCaptions);
      v.removeEventListener('webkitbeginfullscreen', begin);
      v.removeEventListener('webkitendfullscreen', end);
    };
  }, [hideNativeCaptions]);

  useEffect(() => {
    const on = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  /* controls fade away while playing and the pointer is idle */
  const wake = useCallback(() => {
    setChrome(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (video.current && !video.current.paused) setChrome(false);
    }, 2600);
  }, []);

  /* ---------- keyboard: shortcuts + focus trap ---------- */
  const onKeyDown = (e: React.KeyboardEvent) => {
    wake();
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key === 'Tab') {
      const nodes = shell.current?.querySelectorAll<HTMLElement>('button, input, [href], [tabindex]:not([tabindex="-1"])');
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    const tag = (e.target as HTMLElement).tagName;
    const onButton = tag === 'BUTTON';
    if ((e.key === ' ' && !onButton) || e.key === 'k') {
      e.preventDefault();
      toggle();
    } else if (e.key === 'ArrowLeft' && tag !== 'INPUT') seekBy(-5);
    else if (e.key === 'ArrowRight' && tag !== 'INPUT') seekBy(5);
    else if (e.key === 'm') toggleMute();
    else if (e.key === 'f') toggleFull();
    else if (e.key === 'c') setCaptions((c) => !c);
  };

  const VolIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const showChrome = chrome || !playing || ended;

  return createPortal(
    <div
      ref={shell}
      role="dialog"
      aria-modal="true"
      aria-label={`${film.title} film`}
      onKeyDown={onKeyDown}
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, 'Helvetica Neue', Arial, sans-serif" }}
      className="backdrop-fade fixed inset-0 z-[80] flex items-center justify-center bg-[#04070f]/92 p-0 backdrop-blur-md sm:p-6 [@media(max-height:520px)]:p-0"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={frame}
        onPointerMove={wake}
        className={`modal-pop group relative flex flex-col overflow-hidden bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] ${
          full ? 'h-full w-full' : 'film-frame sm:rounded-[28px]'
        }`}
      >
       <div className={`relative w-full ${full ? 'min-h-0 flex-1' : 'film-pic aspect-video'}`}>
        <video
          ref={video}
          className="h-full w-full bg-black object-contain"
          poster={urls.poster}
          preload="metadata"
          playsInline
          onClick={toggle}
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
            wake();
          }}
          onPause={() => {
            setPlaying(false);
            setChrome(true);
          }}
          onEnded={() => {
            setEnded(true);
            setPlaying(false);
            setChrome(true);
          }}
          onWaiting={() => setWaiting(true)}
          onCanPlay={() => setWaiting(false)}
          onPlaying={() => setWaiting(false)}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration);
            hideNativeCaptions();
          }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onProgress={(e) => {
            const v = e.currentTarget;
            if (v.buffered.length) setBuffered(v.buffered.end(v.buffered.length - 1));
          }}
          onVolumeChange={(e) => {
            setVolume(e.currentTarget.volume);
            setMuted(e.currentTarget.muted);
          }}
        >
          <source src={src} type="video/mp4" />
          <track ref={trackEl} kind="captions" srcLang="en" label="English" src={urls.vtt} />
        </video>

        {waiting && !ended && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/25 border-t-white" />
          </div>
        )}

        {(!playing || ended) && !waiting && (
          <button
            type="button"
            onClick={toggle}
            aria-label={ended ? 'Replay film' : 'Play film'}
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {ended ? <RotateCcw className="h-8 w-8" /> : <Play className="ml-1 h-8 w-8 fill-current" />}
          </button>
        )}

        {/* top bar */}
        <div
          className={`absolute inset-x-0 top-0 flex items-start justify-end gap-3 p-3 transition-opacity duration-300 sm:p-4 ${
            showChrome ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close film" className={`${ctl} bg-black/35 backdrop-blur-md`}>
            <X className="h-5 w-5" />
          </button>
        </div>
       </div>

        {/* caption strip: its own space below the picture */}
        <div
          aria-hidden="true"
          className="flex min-h-[4.75rem] shrink-0 items-center justify-center px-4 py-2 text-center sm:min-h-[6rem] sm:px-10 [@media(max-height:520px)]:min-h-[2.75rem] [@media(max-height:520px)]:py-1"
        >
          {captions && cue && (
            <p className="max-w-[56rem] text-balance text-[15px] leading-[1.35] text-white sm:text-[19px] [@media(max-height:520px)]:text-[13px]">{cue}</p>
          )}
        </div>

        {/* controls: glass bar below the captions, so it never covers the film or its captions */}
        <div className="mx-2.5 mb-2.5 shrink-0 rounded-[20px] border border-white/15 bg-white/[0.06] px-3 pb-1.5 pt-3 sm:mx-4 sm:mb-4 sm:px-4 sm:pb-2 [@media(max-height:520px)]:mb-1.5 [@media(max-height:520px)]:pb-1 [@media(max-height:520px)]:pt-1.5">
          <div className="relative flex h-5 items-center">
            <div className="absolute inset-x-0 h-1 rounded-full bg-white/25">
              <div className="h-full rounded-full bg-white/35" style={{ width: duration ? `${(buffered / duration) * 100}%` : 0 }} />
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-[#ffc502]"
                style={{ width: duration ? `${(time / duration) * 100}%` : 0 }}
              />
            </div>
            <input
              type="range"
              aria-label="Seek"
              aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
              min={0}
              max={duration || 0}
              step={0.1}
              value={time}
              onChange={(e) => {
                const t = Number(e.target.value);
                setTime(t);
                if (video.current) video.current.currentTime = t;
              }}
              className="film-range relative h-5 w-full cursor-pointer appearance-none bg-transparent"
            />
          </div>

          <div className="mt-1 flex items-center gap-1 text-white sm:gap-2">
            <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : ended ? 'Replay' : 'Play'} className={ctl}>
              {playing ? <Pause className="h-5 w-5 fill-current" /> : ended ? <RotateCcw className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
            </button>

            <div className="group/vol flex items-center">
              <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className={ctl}>
                <VolIcon className="h-5 w-5" />
              </button>
              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const v = video.current;
                  if (!v) return;
                  const n = Number(e.target.value);
                  v.volume = n;
                  v.muted = n === 0;
                }}
                className="film-range hidden h-5 w-0 cursor-pointer appearance-none bg-white/30 opacity-0 transition-all duration-200 group-focus-within/vol:ml-1 group-focus-within/vol:w-20 group-focus-within/vol:opacity-100 group-hover/vol:ml-1 group-hover/vol:w-20 group-hover/vol:opacity-100 sm:block"
              />
            </div>

            <span className="ml-1 select-none text-xs tabular-nums text-white/85 sm:text-[13px]">
              {fmt(time)} / {fmt(duration || 60)}
            </span>

            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCaptions((c) => !c)}
                aria-label="Captions"
                aria-pressed={captions}
                className={`${ctl} ${captions ? 'bg-white/20' : ''}`}
              >
                <Captions className="h-5 w-5" />
              </button>
              <button type="button" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'} className={ctl}>
                {full ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
