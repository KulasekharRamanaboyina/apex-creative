import React from 'react';
import { GOLD, INK, LINE, Portrait, WHITE } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { fitLines, toLines } from '../story/lines';

/* The warehouse's things and people. Everything is drawn on a 600 by 440 board. */

const src = (file: string) => `/images/erp/${file}.webp`;

/** The business's name around `y`. A long one goes on two lines instead of getting tiny. */
export const Name: React.FC<{ x: number; y: number; w: number; h: number; size: number; name: string; anchor?: 'start' | 'middle'; fill?: string }> = ({ x, y, w, h, size, name, anchor = 'start', fill = INK }) => {
  const oneLine = w / (Array.from(name).length * 0.66);
  const lines = oneLine >= size * 0.8 ? [name] : toLines(name);
  const em = Math.min(size, lines.length > 1 ? fitLines(lines, w, h) : oneLine);
  return (
    <text textAnchor={anchor} fontSize={em} fill={fill} className={k.head}>
      {lines.map((line, i) => (
        <tspan key={i} x={x} y={y + (i - (lines.length - 1) / 2) * em + em * 0.35}>
          {line}
        </tspan>
      ))}
    </text>
  );
};

/* ---- Things ---- */

/** Each cut-out photo's width for a height of 1. */
export const RATIO = { box: 1.132, phones: 0.933, pack: 1.562, lamp: 0.642, kettle: 0.713, jack: 1.569, van: 1.653 };
export type Thing = keyof typeof RATIO;

/** A thing, fitted into a `w` by `h` space around its middle. */
/* Boxes and products come in yellow, and in grey. */
export const Cut: React.FC<{ thing: Thing; x?: number; y?: number; w?: number; h: number; grey?: boolean }> = ({ thing, x = 0, y = 0, w = 999, h, grey = false }) => {
  const tall = Math.min(h, w / RATIO[thing]);
  const wide = tall * RATIO[thing];
  return <image href={src(grey ? `${thing}-grey` : thing)} x={x - wide / 2} y={y - tall / 2} width={wide} height={tall} />;
};

/** A pallet truck `w` wide with its load, standing on `y`. */
export const Load: React.FC<{ x: number; y: number; w: number; rows?: number }> = ({ x, y, w, rows = 3 }) => {
  const box = w * 0.19;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Cut thing="jack" x={w / 2} y={(-w / RATIO.jack) / 2} w={w} h={w} />
      {Array.from({ length: rows * 3 }, (_, i) => (
        <Cut key={i} thing="box" x={w * 0.1 + (i % 3) * box * 1.02} y={-w * 0.075 - box * 0.442 - Math.floor(i / 3) * box * 0.85} h={box / RATIO.box} />
      ))}
    </g>
  );
};

/** A photo that fills its frame. */
export const Shot: React.FC<{ photo: 'racks' | 'rackb' | 'aisle' | 'floor' | 'scan' | 'reach'; x: number; y: number; w: number; h: number }> = ({ photo, x, y, w, h }) => (
  <svg x={x} y={y} width={w} height={h}>
    <image href={src(photo)} width={w} height={h} preserveAspectRatio="xMidYMid slice" />
  </svg>
);

/* ---- People ---- */

export type Person = 'maker' | 'owner' | 'office' | 'customer';
export const Face: React.FC<Omit<React.ComponentProps<typeof Portrait>, 'src'> & { who: Person }> = ({ who, ...frame }) => <Portrait src={src(who)} {...frame} />;

/* ---- The system ---- */

/** An icon for each part of the business, drawn around its middle in a 24 by 24 box. */
const TABS = {
  Sales: 'M-9 -9H1L10 0L1 9L-9 -1zM-4.5 -5.5v2',
  Inventory: 'M-9 -9H9V9H-9zM-9 -3H9M-2.5 -3V2H2.5V-3',
  Procurement: 'M-11 -8H-7L-4 4H7L10 -4.5H-6M-3 9h0.01M6 9h0.01',
  Production: 'M-9 -7H9V9H-9zM-9 -1.5H9M-4.5 -10V-6M4.5 -10V-6',
  Finance: 'M-9 9V1H-5V9zM-2 9V-4H2V9zM5 9V-9H9V9z',
} as const;
export type Tab = keyof typeof TABS;
const NAMES = Object.keys(TABS) as Tab[];
const CLOSED = 42;
const OPEN = 174;

/** The ERP's screen: one bar on top with an icon for each part of the business, and the open one spelled out. The page starts 50 down. */
export const Screen: React.FC<{ tab: Tab; tone: 'gold' | 'ink'; name: string; children: React.ReactNode }> = ({ tab, tone, name, children }) => (
  <svg y="10" width="600" height="420" viewBox="0 0 600 420">
    <rect width="600" height="420" fill={WHITE} />
    <rect width="600" height="50" fill={tone === 'gold' ? GOLD : INK} />
    <Name x={18} y={25} w={212} h={38} size={25} name={name} fill={tone === 'gold' ? INK : WHITE} />
    {NAMES.map((label, i) => {
      const open = label === tab;
      return (
        <g key={label} transform={`translate(${600 - 10 - OPEN - 4 * CLOSED + i * CLOSED + (i > NAMES.indexOf(tab) ? OPEN - CLOSED : 0)} 0)`}>
          {open && <rect y="8" width={OPEN} height="43" fill={WHITE} />}
          <path d={TABS[label]} transform="translate(22 28) scale(0.86)" fill="none" stroke={open || tone === 'gold' ? INK : WHITE} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
          {open && (
            <text x="41" y="35" fontSize="18" className={k.head}>
              {label}
            </text>
          )}
        </g>
      );
    })}
    {children}
  </svg>
);

/** A photo of a thing or a person on a quiet square, with its name underneath. */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; label: string; children: React.ReactNode }> = ({ x, y, w, h, label, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} fill={WHITE} />
    {children}
    <text x={w / 2} y={h - 12} textAnchor="middle" fontSize="16.5" className={k.head}>
      {label}
    </text>
  </g>
);

export const Rule: React.FC<{ d: string }> = ({ d }) => <path d={d} stroke={LINE} strokeWidth="2" fill="none" />;
