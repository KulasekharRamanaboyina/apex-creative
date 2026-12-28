import type { SubjectId } from './content';

/**
 * Every picture is made from the same set of pieces. Changing the picture only
 * moves, turns and resizes them, so one picture flies apart into the next.
 */
export type Kind = 'circle' | 'half' | 'quarter' | 'bar';
export type Role = 'ground' | 'main' | 'second';

export interface Pose {
  x: number;
  y: number;
  /** Turned this many degrees. */
  r: number;
  sx: number;
  sy: number;
  role: Role;
}

/** Drawn in this order, so later pieces sit on top. */
export const PIECES: { id: string; kind: Kind }[] = [
  { id: 'c0', kind: 'circle' },
  { id: 'c1', kind: 'circle' },
  { id: 'c2', kind: 'circle' },
  { id: 'c3', kind: 'circle' },
  { id: 'c4', kind: 'circle' },
  { id: 'b0', kind: 'bar' },
  { id: 'q0', kind: 'quarter' },
  { id: 'q1', kind: 'quarter' },
  { id: 'h0', kind: 'half' },
  { id: 'h1', kind: 'half' },
  { id: 'h2', kind: 'half' },
  { id: 'h3', kind: 'half' },
  { id: 'h4', kind: 'half' },
  { id: 'h5', kind: 'half' },
  { id: 'h6', kind: 'half' },
  { id: 'h7', kind: 'half' },
  { id: 'b1', kind: 'bar' },
  { id: 'b2', kind: 'bar' },
  { id: 'b3', kind: 'bar' },
  { id: 'b4', kind: 'bar' },
  { id: 'b5', kind: 'bar' },
  { id: 'c5', kind: 'circle' },
  { id: 'c6', kind: 'circle' },
];

/** Each is 100 units in radius, or 100 wide for a bar. */
export const PATHS: Record<Kind, string> = {
  circle: 'M-100 0A100 100 0 0 1 100 0A100 100 0 0 1 -100 0Z',
  half: 'M-100 0A100 100 0 0 1 100 0Z',
  quarter: 'M0 0H100A100 100 0 0 1 0 100Z',
  bar: 'M-50 -50H50V50H-50Z',
};

/** A round piece of radius `size`. */
const at = (x: number, y: number, size: number, role: Role, r = 0): Pose => ({ x, y, r, sx: size / 100, sy: size / 100, role });
/** A bar from one point to another. */
const line = (x1: number, y1: number, x2: number, y2: number, thick: number, role: Role): Pose => ({
  x: (x1 + x2) / 2,
  y: (y1 + y2) / 2,
  r: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI,
  sx: Math.hypot(x2 - x1, y2 - y1) / 100,
  sy: thick / 100,
  role,
});

/* Pictures are drawn on a 600 x 600 square */

/** A record, cut down the middle with the halves slipped past each other. */
const music: Record<string, Pose> = {};
[
  [262, 'main'],
  [204, 'ground'],
  [186, 'main'],
  [92, 'second'],
].forEach(([size, role], i) => {
  music[`h${i}`] = at(296, 270, size as number, role as Role, -90);
  music[`h${i + 4}`] = at(304, 330, size as number, role as Role, 90);
});
music.c5 = at(296, 270, 20, 'ground');
music.c6 = at(304, 330, 20, 'ground');

const coffee: Record<string, Pose> = {
  c1: at(462, 352, 98, 'second'),
  c2: at(462, 352, 50, 'ground'),
  h0: at(262, 270, 214, 'main', 180),
  b0: line(20, 540, 504, 540, 40, 'main'),
  b1: line(48, 282, 476, 282, 24, 'second'),
  h1: at(172, 210, 36, 'second', 90),
  h2: at(172, 138, 36, 'second', -90),
  h3: at(262, 210, 36, 'main', 90),
  h4: at(262, 138, 36, 'main', -90),
  h5: at(262, 66, 36, 'main', 90),
  h6: at(352, 210, 36, 'second', 90),
  h7: at(352, 138, 36, 'second', -90),
};

const flowers: Record<string, Pose> = {
  b0: line(300, 384, 300, 600, 24, 'main'),
  q0: at(312, 600, 138, 'second', -90),
  q1: at(288, 600, 138, 'main', 180),
  c5: at(300, 226, 112, 'main'),
  c6: at(300, 226, 50, 'ground'),
};
// Eight petals whose flat sides meet edge to edge
for (let i = 0; i < 8; i++) {
  const turn = (i * Math.PI) / 4;
  flowers[`h${i}`] = at(300 + Math.sin(turn) * 156, 226 - Math.cos(turn) * 156, 64, i % 2 ? 'second' : 'main', i * 45);
}

const bikes: Record<string, Pose> = {
  c0: at(330, 178, 150, 'second'),
  c1: at(136, 420, 134, 'main'),
  c2: at(136, 420, 106, 'ground'),
  c3: at(464, 420, 134, 'main'),
  c4: at(464, 420, 106, 'ground'),
  b0: line(136, 420, 282, 420, 18, 'main'),
  b1: line(136, 420, 226, 236, 18, 'main'),
  b2: line(214, 196, 282, 420, 18, 'main'),
  b3: line(226, 236, 410, 236, 18, 'main'),
  b4: line(282, 420, 410, 236, 18, 'main'),
  b5: line(392, 172, 464, 420, 18, 'main'),
  h0: at(212, 198, 44, 'main'),
  q0: at(388, 158, 56, 'main'),
  c5: at(136, 420, 20, 'second'),
  c6: at(464, 420, 20, 'second'),
  q1: at(282, 420, 34, 'main', 45),
};

const PICTURES: Record<SubjectId, Record<string, Pose>> = { music, coffee, flowers, bikes };

/** Pieces a picture doesn't need wait in the middle, too small to see. */
export const poseOf = (subject: SubjectId, id: string): Pose => PICTURES[subject][id] ?? at(300, 300, 0, 'main');

/** How far a piece drifts when there's no grid holding it. Pieces with the same centre stay together. */
export const drift = ({ x, y }: Pose) => {
  const i = Math.round(x * 3 + y * 7);
  return { x: ((i * 37) % 90) - 45, y: ((i * 53) % 80) - 40, r: ((i * 29) % 44) - 22 };
};

export const countOf = (subject: SubjectId, kind: Kind) =>
  PIECES.filter((p) => p.kind === kind && PICTURES[subject][p.id]).length;
