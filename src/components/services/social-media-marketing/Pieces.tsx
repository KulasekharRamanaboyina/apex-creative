import React from 'react';
import { GOLD, INK, LINE, WHITE } from '../story/AppKit';
import k from '../story/AppKit.module.css';

/* The bakery's photos and app parts. Everything is drawn on a 600 by 440 board. */

export type Photo =
  | 'cupcake' | 'whitecake' | 'cake' | 'slice' | 'wedge' | 'flour' | 'bread' | 'pastries' | 'cookies' | 'darkcup' | 'naked' | 'baker'
  | 'star' | 'foodie' | 'regular' | 'meera' | 'dev'
  | 'bad1' | 'bad2' | 'bad3';

/** A photo that fills its frame. `at` is which part stays in view, as an SVG alignment. */
export const Shot: React.FC<{ photo: Photo; x?: number; y?: number; w: number; h?: number; at?: string }> = ({ photo, x = 0, y = 0, w, h = w, at = 'xMidYMid' }) => (
  <svg x={x} y={y} width={w} height={h}>
    <image href={`/images/social/${photo}.webp`} width={w} height={h} preserveAspectRatio={`${at} slice`} />
  </svg>
);

/** Drawn around its middle, about 24 wide. */
export const Heart: React.FC<{ x: number; y: number; scale?: number; fill?: string; stroke?: string }> = ({ x, y, scale = 1, fill = GOLD, stroke = INK }) => (
  <path
    d="M0 10C-7 4.5 -11.5 0.5 -11.5 -4a5.8 5.8 0 0 1 11.5 -2.5a5.8 5.8 0 0 1 11.5 2.5C11.5 0.5 7 4.5 0 10z"
    transform={`translate(${x} ${y}) scale(${scale})`}
    fill={fill}
    stroke={stroke}
    strokeWidth={2.2}
    strokeLinejoin="round"
  />
);

/** A phone, 224 wide. Its screen is 206 by 402, from 9 9. */
export const Phone: React.FC<{ x: number; children: React.ReactNode }> = ({ x, children }) => (
  <g transform={`translate(${x} 10)`}>
    <rect width="224" height="420" rx="26" fill="#2b2d2a" />
    <rect x="9" y="9" width="206" height="402" rx="18" fill={WHITE} />
    {children}
  </g>
);

/** The first letter of the business, as its picture. */
export const Avatar: React.FC<{ x: number; y: number; r: number; name: string }> = ({ x, y, r, name }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={GOLD} />
    <text x={x} y={y + r * 0.42} textAnchor="middle" fontSize={r * 1.2} className={k.head}>
      {Array.from(name)[0]?.toUpperCase()}
    </text>
  </>
);

export const Rule: React.FC<{ d: string }> = ({ d }) => <path d={d} stroke={LINE} strokeWidth="2" fill="none" />;
