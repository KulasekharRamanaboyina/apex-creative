import React from 'react';
import { GOLD, INK, WHITE, delay } from '../story/AppKit';
import k from '../story/AppKit.module.css';

/* The flower shop's photos and search parts. Everything is drawn on a 600 by 440 board. */

/** A photo that fills its frame. `photo` is a path under /images, `at` the part that stays in view. */
export const Shot: React.FC<{ photo: string; x?: number; y?: number; w: number; h?: number; at?: string }> = ({ photo, x = 0, y = 0, w, h = w, at = 'xMidYMid' }) => (
  <svg x={x} y={y} width={w} height={h}>
    <image href={`/images/${photo}.webp`} width={w} height={h} preserveAspectRatio={`${at} slice`} />
  </svg>
);

/** A search box with something typed in it. */
export const SearchBar: React.FC<{ x: number; y: number; w: number; h?: number; typed: string; size?: number }> = ({ x, y, w, h = 56, typed, size = 23 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={h / 2} fill={WHITE} />
    <text key={typed} x={h * 0.5} y={h / 2 + size * 0.36} fontSize={size} className={`${k.plain} ${k.typed}`} style={delay(0.1)}>
      {typed}
    </text>
    <circle cx={w - h / 2} cy={h / 2} r={h / 2 - 6} fill={GOLD} />
    <path d="M0 -7.5a7 7 0 1 0 0.01 0M5 4.5l6 6" transform={`translate(${w - h / 2 - 2} ${h / 2 - 1.5})`} fill="none" stroke={INK} strokeWidth="3.2" />
  </g>
);

/** A map pin, its point at `x` `y`. */
export const Pin: React.FC<{ x: number; y: number; size?: number; fill?: string; dot?: string }> = ({ x, y, size = 1, fill = INK, dot = WHITE }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M0 0C-4 -9 -13 -14 -13 -25a13 13 0 0 1 26 0C13 -14 4 -9 0 0z" fill={fill} />
    <circle cy="-25" r="5" fill={dot} />
  </g>
);

export const Star: React.FC<{ x: number; y: number; r: number; fill?: string }> = ({ x, y, r, fill = GOLD }) => (
  <path
    d={`M${Array.from({ length: 10 }, (_, i) => {
      const [a, far] = [(i * Math.PI) / 5 - Math.PI / 2, i % 2 ? r * 0.45 : r];
      return `${(x + Math.cos(a) * far).toFixed(1)} ${(y + Math.sin(a) * far).toFixed(1)}`;
    }).join('L')}z`}
    fill={fill}
  />
);
