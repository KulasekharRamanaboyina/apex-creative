import { useEffect, useState } from 'react';
import type { Ease } from './content';

/* Every movement comes from these few curves. */

type Curve = (t: number) => number;

export const CURVES: Record<Ease, Curve> = {
  stiff: (t) => t,
  smooth: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
  springy: (t) => (t >= 1 ? 1 : 1 - Math.exp(-4.5 * t) * Math.cos(9 * t)),
};

export const round = (n: number, places = 3) => Number(n.toFixed(places));

/** A CSS easing that follows `curve`. */
export const toEasing = (curve: Curve, stops = 48) =>
  `linear(${Array.from({ length: stops + 1 }, (_, i) => round(curve(i / stops), 4)).join(', ')})`;

/** A dropped ball: when it lands, and how high each bounce goes (1 is where it fell from). */
const LANDS = [0.28, 0.62, 0.86, 1];
const HEIGHTS = [0.62, 0.3, 0.1];
export const heightAt: Curve = (t) => {
  if (t <= LANDS[0]) return 1 - (t / LANDS[0]) ** 2;
  const i = LANDS.findIndex((land) => t <= land);
  if (i < 1) return 0;
  const u = (t - LANDS[i - 1]) / (LANDS[i] - LANDS[i - 1]);
  return HEIGHTS[i - 1] * 4 * u * (1 - u);
};

/** Set once on the stage; the stylesheet uses them by name. */
export const EASINGS = {
  '--spring': toEasing(CURVES.springy),
  '--bounce': toEasing((t) => 1 - heightAt(t), 60),
} as React.CSSProperties;

/**
 * Counts up while `running`. Used as a key, so a scene plays again on every beat.
 * A new `cue` (what the visitor picked) starts the wait over, so it's never cut short.
 */
export function useBeat(running: boolean, ms: number, cue = '') {
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setBeat((n) => n + 1), ms);
    return () => window.clearInterval(timer);
  }, [running, ms, cue]);
  return beat;
}
