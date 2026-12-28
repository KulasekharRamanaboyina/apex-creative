import type { Ease } from './content';
import { CURVES, round, toEasing } from './motion';

/* The dot hops along the letters of a word and back again. Its path and the way each
   letter gives under it are worked out here as numbers over time; every `linear()`
   easing below plays one of them. */

/** Which letter it's on at each hop, there and back, so the loop has no jump cut. */
const ROUTE = [0, 1, 2, 3, 2, 1];
export const HOPS = ROUTE.length;

/* The drawing, in its own units. The keyframes in Motion.module.css use the same ones. */
export const COLUMN = 150;
export const BASE = 432;
export const CAP = 152;
export const R = 60;
const HIGH = 140;
/** How far a letter's top sinks when it's fully pressed. */
const GIVE = CAP * 0.34;

interface Feel {
  /** The part of each hop spent on the letter. */
  rest: number;
  /** How far the letter and the dot give way. */
  give: number;
  height: number;
}
const FEELS: Record<Ease, Feel> = {
  stiff: { rest: 0.24, give: 0, height: 0.72 },
  smooth: { rest: 0.3, give: 0.3, height: 0.86 },
  springy: { rest: 0.4, give: 1, height: 1 },
};

/** Where time `t` (0 to 1) falls: which hop, and how far through it. */
const split = (t: number) => {
  const at = (t % 1) * HOPS;
  const hop = Math.floor(at);
  return { hop, p: at - hop };
};

const pressed = (ease: Ease, p: number) => {
  const { rest, give } = FEELS[ease];
  return p < rest ? give * Math.sin((p / rest) * Math.PI) : 0;
};

const pose = (ease: Ease, t: number) => {
  const { rest, height } = FEELS[ease];
  const { hop, p } = split(t);
  const from = ROUTE[hop];
  const to = ROUTE[(hop + 1) % HOPS];
  const press = pressed(ease, p);
  if (p < rest) return { x: from / 3, y: (-press * GIVE) / HIGH, squash: press };

  const u = (p - rest) / (1 - rest);
  const e = ease === 'smooth' ? CURVES.smooth(u) * 0.5 + u * 0.5 : u;
  return {
    x: (from + (to - from) * e) / 3,
    // The stiff one goes up and down in straight lines, like a machine
    y: height * (ease === 'stiff' ? 1 - Math.abs(2 * u - 1) : 4 * e * (1 - e)),
    squash: ease === 'springy' ? -0.8 * Math.abs(2 * u - 1) * Math.min(1, u * 8, (1 - u) * 8) : 0,
  };
};

/** One letter: sinks while the dot's on it, then wobbles once it's gone. */
const letter = (ease: Ease, index: number, t: number) => {
  const { rest, give } = FEELS[ease];
  const { hop, p } = split(t);
  if (ROUTE[hop] !== index) return 0;
  if (p < rest) return pressed(ease, p);
  const v = (p - rest) / (1 - rest);
  return -0.6 * give * Math.sin(v * Math.PI * 3) * (1 - v) ** 2;
};

/** Looks where it's going: right on the way there, left on the way back. */
const look = (t: number) => Math.max(-1, Math.min(1, Math.sin((t + 0.04) * Math.PI * 2) * 5));

const STOPS = 180;
export const jumpEasings = (ease: Ease) =>
  ({
    '--jump-x': toEasing((t) => pose(ease, t).x, STOPS),
    '--jump-y': toEasing((t) => pose(ease, t).y, STOPS),
    '--jump-squash': toEasing((t) => pose(ease, t).squash, STOPS),
    '--jump-look': toEasing((t) => (ease === 'stiff' ? 0 : look(t)), STOPS),
  }) as React.CSSProperties;

export const letterEasing = (ease: Ease, index: number) => toEasing((t) => letter(ease, index, t), STOPS);

/** Bits thrown up each time it lands: which letter, and where each one flies to. */
export const BURSTS = ROUTE.map((column, hop) => ({
  hop,
  x: COLUMN * (column + 0.5),
  bits: Array.from({ length: 8 }, (_, i) => {
    const angle = Math.PI * (1.04 + (i / 7) * 0.92);
    const reach = 92 + ((i * 37 + hop * 23) % 50);
    return { x: round(Math.cos(angle) * reach, 1), y: round(Math.sin(angle) * reach * 0.85, 1), size: 6 + ((i + hop) % 3) * 3 };
  }),
}));
