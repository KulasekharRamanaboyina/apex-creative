'use client';

import { useEffect, useState } from 'react';

/**
 * Tiny signal so page sections can start their intro animations exactly when
 * the splash preloader lifts, instead of playing hidden underneath it.
 */

const EVENT = 'apex:preloader-done';

declare global {
  interface Window {
    __apexPreloaderDone?: boolean;
  }
}

export function markPreloaderDone() {
  if (typeof window === 'undefined') return;
  window.__apexPreloaderDone = true;
  window.dispatchEvent(new Event(EVENT));
}

/** True once the splash has finished (immediately on client-side navigations). */
export function usePreloaderDone() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.__apexPreloaderDone) {
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener(EVENT, onDone);
    return () => window.removeEventListener(EVENT, onDone);
  }, []);

  return done;
}
