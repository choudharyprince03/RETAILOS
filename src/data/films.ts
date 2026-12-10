import { groupByKey, type GroupKey } from './capability-groups';

export type FilmKey = GroupKey | 'ai-clienteling';

export interface Film {
  key: FilmKey;
  /** Capability group whose Capabilities-page section links to this film, if any. */
  groupKey?: GroupKey;
  title: string;
  /** One line shown under the thumbnail. */
  description: string;
  /** Base file name under /videos. */
  file: string;
  /** Length shown on the thumbnail. */
  duration: string;
}

/**
 * Files live in /public/videos as:
 *   <file>-720.mp4 (default), <file>-480.mp4 (small screens / data saver / slow links),
 *   <file>-poster.jpg and <file>.vtt (English captions).
 */
const FILM_META: { key: FilmKey; groupKey?: GroupKey; title?: string; description?: string; file: string }[] = [
  { key: 'store-space-planning', groupKey: 'store-space-planning', file: 'store-space-planning' },
  { key: 'catalogue-intelligence', groupKey: 'catalogue-intelligence', file: 'catalogue-intelligence' },
  { key: 'ai-product-imagery', groupKey: 'ai-product-imagery', file: 'ai-product-imagery' },
  {
    key: 'ai-clienteling',
    title: 'AI Clienteling',
    // Wording taken from the film's own captions; AI Clienteling has no capability group yet.
    description: 'Brings permitted client history, preferences and wishlists into an appointment brief.',
    file: 'ai-clienteling',
  },
];

export const FILMS: Film[] = FILM_META.map((m) => {
  const g = m.groupKey ? groupByKey(m.groupKey) : null;
  return {
    key: m.key,
    groupKey: m.groupKey,
    title: m.title ?? g?.title ?? m.key,
    description: m.description ?? g?.sentence ?? '',
    file: m.file,
    duration: '1:00',
  };
});

export const filmByKey = (key: string | null | undefined) => FILMS.find((f) => f.key === key) ?? null;
export const filmForGroup = (group: string) => FILMS.find((f) => f.groupKey === group) ?? null;

export const filmUrls = (f: Film) => ({
  poster: `/videos/${f.file}-poster.jpg`,
  vtt: `/videos/${f.file}.vtt`,
  src720: `/videos/${f.file}-720.mp4`,
  src480: `/videos/${f.file}-480.mp4`,
});
