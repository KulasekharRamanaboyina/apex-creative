import React from 'react';
import { Scene } from './Scene';
import k from './AppKit.module.css';

/* A believable sample app, for the pages that sell one. Everything is drawn on a 600 by 440 board. */

export const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

export const INK = '#080908';
export const WHITE = '#ffffff';
export const GOLD = '#ffc900';
/** Quiet surfaces inside the app, and its hairlines. */
export const MIST = '#f1efea';
export const LINE = '#e4e1d9';

/** One step's scene. A new `play` starts the scene over. */
export const AppBoard: React.FC<{ on: boolean; playing: boolean; play: string; children: React.ReactNode }> = ({ on, playing, play, children }) => (
  <Scene on={on} className={k.scene}>
    <div>
      <svg key={`${on}-${play}`} viewBox="0 0 600 440" className={k.board} data-playing={playing}>
        {children}
      </svg>
    </div>
  </Scene>
);

/* ---- Photos ---- */

/**
 * A cut-out photo in a `w` by `h` frame. Every photo is 600 by 456 with the head in the
 * same place, so `span` (how much of its height shows) works for all of them.
 */
export const Portrait: React.FC<{ src: string; x?: number; y?: number; w: number; h?: number; bg?: string; span?: number }> = ({
  src,
  x = 0,
  y = 0,
  w,
  h = w,
  bg = LINE,
  span = 345,
}) => {
  const wide = (span * w) / h;
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`${300 - wide / 2} ${Math.min(24, 456 - span)} ${wide} ${span}`}>
      <rect x={300 - wide / 2} y="-300" width={wide} height="900" fill={bg} />
      <image href={src} width="600" height="456" />
    </svg>
  );
};

/* ---- Small parts ---- */

/** Line icons, drawn around their middle in a 24 by 24 box. */
export const ICONS = {
  people: 'M-3 -1a4.5 4.5 0 1 0 -0.01 0M-11 10q0 -8 8 -8t8 8M4 -9.5a4.5 4.5 0 0 1 0 8.5M7.5 2.5q4 2 4 7.5',
  person: 'M-10 -8H10V8H-10zM-4 -0.5a2.5 2.5 0 1 0 -0.01 0M-7.5 5q3.5 -4 7 0M3 -3H7M3 1.5H7',
  board: 'M-10 -9H-4V9H-10zM-3 -9H3V3H-3zM4 -9H10V6H4z',
  chat: 'M-10 -8H10V5H0L-5 10V5H-10z',
  chart: 'M-10 10H10M-7 7V0M0 7V-9M7 7V-4',
  website: 'M-10 -8H10V8H-10zM-10 -3.5H10',
  ad: 'M-9 -3H-3L7 -8V8L-3 3H-9zM-6 3V8',
  email: 'M-10 -7.5H10V7.5H-10zM-10 -7.5L0 1.5L10 -7.5',
  phone: 'M-6 -10H6V10H-6zM-1.5 6.5H1.5',
  pin: 'M0 10Q-8 1 -8 -3a8 8 0 0 1 16 0Q8 1 0 10zM0 -0.5a2.5 2.5 0 1 0 -0.01 0',
  brush: 'M-9 -9H7V-3H-9zM7 -6H10V1H0V4M-2 4H2V10H-2z',
  clock: 'M0 -10a10 10 0 1 0 0.01 0M0 -5.5V0H4.5',
  send: 'M-10 -8L10 0L-10 8L-6 0zM-6 0H3',
  truck: 'M-11 -7H3V6H-11zM3 -2H8L11 2V6H3M-6 6a2.5 2.5 0 1 0 0.01 0M6 6a2.5 2.5 0 1 0 0.01 0',
  tick: 'M-6 0L-2 4.5L6.5 -5',
} as const;
export type Icon = keyof typeof ICONS;

export const delay = (seconds: number) => vars({ '--delay': `${seconds}s` });

export const IconMark: React.FC<{ icon: Icon; x: number; y: number; scale?: number; stroke?: string }> = ({ icon, x, y, scale = 1, stroke = INK }) => (
  <path d={ICONS[icon]} transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
);

/** An icon on a square, `size` wide. */
export const Tile: React.FC<{ icon: Icon; x: number; y: number; size: number; bg?: string; stroke?: string }> = ({ icon, x, y, size, bg = GOLD, stroke }) => (
  <>
    <rect x={x} y={y} width={size} height={size} fill={bg} />
    <IconMark icon={icon} x={x + size / 2} y={y + size / 2} scale={size / 42} stroke={stroke} />
  </>
);

export const Button: React.FC<{ x: number; y: number; w: number; h?: number; label: string; gold?: boolean }> = ({ x, y, w, h = 40, label, gold = false }) => (
  <g className={k.button} data-gold={gold}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} />
    <text x={x + w / 2} y={y + h * 0.5 + 6} textAnchor="middle" fontSize="17">
      {label}
    </text>
  </g>
);

/** The business's name, shrunk to fit `width`. */
export const Brand: React.FC<{ x: number; y: number; width: number; size: number; name: string; anchor?: 'start' | 'middle' | 'end'; fill?: string }> = ({
  x,
  y,
  width,
  size,
  name,
  anchor = 'start',
  fill,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={Math.min(size, width / (Array.from(name).length * 0.66))} fill={fill} className={k.head}>
    {name}
  </text>
);

export const Tick: React.FC<{ x: number; y: number; r: number; className?: string; bg?: string; fg?: string }> = ({ x, y, r, className, bg = GOLD, fg = INK }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={className}>
      <circle r={r} fill={bg} />
      <path d={`M${-r * 0.42} 0l${r * 0.32} ${r * 0.34} ${r * 0.54} ${-r * 0.62}`} fill="none" stroke={fg} strokeWidth={r * 0.24} />
    </g>
  </g>
);

/* ---- The app ---- */

/** An app's window: a menu down the side, a title on top, and whatever page is open. */
export const AppWindow: React.FC<{
  x?: number;
  w?: number;
  /** The menu is yellow on the black stage, and black on the yellow one. */
  menu: 'gold' | 'ink';
  items: readonly { id: string; icon: Icon }[];
  page: string;
  title: string;
  name: string;
  /** Sits at the right of the title bar in place of the business's name. */
  aside?: React.ReactNode;
  children: React.ReactNode;
}> = ({ x = 0, w = 600, menu, items, page, title, name, aside, children }) => {
  const [bg, fg] = menu === 'gold' ? [GOLD, INK] : [INK, WHITE];
  return (
    <svg x={x} y="10" width={w} height="420" viewBox={`0 0 ${w} 420`}>
      <rect width={w} height="420" fill={WHITE} />
      <rect width="48" height="420" fill={bg} />
      <text x="24" y="36" textAnchor="middle" fontSize="26" fill={fg} className={k.head}>
        {Array.from(name)[0]?.toUpperCase()}
      </text>
      {items.map(({ id, icon }, i) => (
        <g key={id}>
          {id === page && <rect x="7" y={64 + i * 46} width="34" height="34" fill={menu === 'gold' ? INK : GOLD} />}
          <IconMark icon={icon} x={24} y={81 + i * 46} scale={0.85} stroke={id === page ? (menu === 'gold' ? WHITE : INK) : fg} />
        </g>
      ))}
      <text x="64" y="36" fontSize="25" className={k.head}>
        {title}
      </text>
      {aside ?? <Brand x={w - 16} y={34} width={210} size={17} name={name} anchor="end" />}
      <path d={`M48 53H${w}`} stroke={LINE} strokeWidth="2" />
      {children}
    </svg>
  );
};

/** How many, on a yellow square at the end of the title bar. */
export const Count: React.FC<{ x: number; n: number; className?: string }> = ({ x, n, className }) => (
  <g className={className}>
    <rect x={x} y="13" width="30" height="28" fill={GOLD} />
    <text x={x + 15} y="33.5" textAnchor="middle" fontSize="18" className={k.head}>
      {n}
    </text>
  </g>
);
