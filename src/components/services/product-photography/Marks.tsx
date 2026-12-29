import React from 'react';

/* Everything a camera sees and you'd rather it didn't: dust, hairs, a fingerprint and scuffs.
   Drawn over the front photo, which is 600 by 400 here. */

/** Repeatable, so the server and the browser draw the same specks. */
const scatter = (count: number, seed: number) => {
  let n = seed;
  const next = () => (n = (n * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => ({ a: next(), b: next(), c: next() }));
};
/** Mostly fine dust, with the odd bigger fleck. */
const size = (n: number) => Number((0.25 + n ** 5 * 1.3).toFixed(2));
const place = (n: number) => Number(n.toFixed(1));

/** Along the headband, then on both ear cups. */
const DUST = [
  ...scatter(170, 7).map(({ a, b, c }) => {
    const turn = Math.PI * (1.08 + a * 0.84);
    const r = 118 + b * 9;
    return { x: place(301 + Math.cos(turn) * r), y: place(174 + Math.sin(turn) * r), r: size(c) };
  }),
  ...scatter(260, 23).map(({ a, b, c }, i) => ({ x: place((i % 2 ? 372 : 236) + (a + c - 1) * 46 + (i % 2 ? -4 : 4)), y: place(258 + (b - 0.5) * 100), r: size(c) })),
];
const SPECKS = scatter(110, 91).map(({ a, b, c }) => ({ x: place(a * 600), y: place(b * 400), r: size(c) }));

export const Marks: React.FC<{ className: string }> = ({ className }) => (
  <svg viewBox="0 0 600 400" className={className}>
    <g fill="#3a2f0c" opacity="0.6">
      {SPECKS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} />
      ))}
    </g>
    <g fill="#f5f3ef" opacity="0.85">
      {DUST.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} />
      ))}
    </g>
    {/* Greasy smudges */}
    <g fill="#f5f3ef" opacity="0.2" style={{ filter: 'blur(3px)' }}>
      <ellipse cx="226" cy="262" rx="15" ry="26" transform="rotate(-16 226 262)" />
      <ellipse cx="345" cy="54" rx="30" ry="6" transform="rotate(12 345 54)" />
      <ellipse cx="384" cy="250" rx="14" ry="22" transform="rotate(18 384 250)" />
    </g>
    <g fill="none" stroke="#f5f3ef" strokeLinecap="round">
      <path strokeWidth="0.7" opacity="0.8" d="M206 232c14-16 30-8 34 8s16 14 20 4M262 61c12-8 22-3 30 0" />
      {/* Fingerprint */}
      <path
        transform="rotate(-24 382 262)"
        strokeWidth="1"
        opacity="0.55"
        d="M370 262a12 15 0 0 1 24 0v8M373 264a9 12 0 0 1 18 0v10M376 266a6 9 0 0 1 12 0v11M379 268a3 6 0 0 1 6 0v11M367 262a15 18 0 0 1 30 0M370 266v7"
      />
    </g>
    <path fill="none" stroke="#3a2f0c" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" d="M92 118c24-18 40-6 48 6M486 322c16-20 34-14 46-4" />
  </svg>
);
