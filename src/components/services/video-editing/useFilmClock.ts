'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Clip } from './content';
import { lengthOf } from './content';

const stamp = (secs: number) => `0:${String(Math.floor(secs)).padStart(2, '0')}.${Math.floor((secs % 1) * 10)}`;

/**
 * Plays a list of clips on a loop. Only a cut re-renders; in between, the position (0 to 1)
 * is written straight to the page: as `--t` on [data-t], as text in [data-clock] and as the
 * value of any range input under `rootRef`.
 */
export function useFilmClock(clips: readonly Clip[], running: boolean) {
  const rootRef = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const held = useRef(false);
  const [index, setIndex] = useState(0);

  const show = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const t = position.current;
    const total = lengthOf(clips);
    root.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => el.style.setProperty('--t', t.toFixed(5)));
    root.querySelectorAll('[data-clock]').forEach((el) => (el.textContent = stamp(t * total)));
    root.querySelectorAll<HTMLInputElement>('input[type=range]').forEach((el) => (el.value = String(t * 100)));
    let end = 0;
    const now = clips.findIndex((c) => (end += c.secs) > t * total);
    setIndex(now < 0 ? clips.length - 1 : now);
  }, [clips]);

  useEffect(() => {
    let last: number | null = null;
    let frame = requestAnimationFrame(function tick(time) {
      // A long gap means the tab was hidden: carry on from where it was
      const passed = last === null ? 0 : Math.min((time - last) / 1000, 0.1);
      last = time;
      if (running && !held.current) position.current = (position.current + passed / lengthOf(clips)) % 1;
      show();
      if (running) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [clips, running, show]);

  const seek = useCallback(
    (t: number) => {
      position.current = Math.min(Math.max(t, 0), 0.9999);
      show();
    },
    [show],
  );
  const hold = useCallback((on: boolean) => {
    held.current = on;
  }, []);

  return { rootRef, index: Math.min(index, clips.length - 1), seek, hold };
}
