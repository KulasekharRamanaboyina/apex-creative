import React from 'react';
import { fitLines, toLines } from '../story/lines';
import { CUP } from './content';
import s from './Landing.module.css';

/* The parts every scene is made of. Everything is drawn on a 600 by 440 board. */

export const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

/** A visitor. */
export const Plane: React.FC<{ size?: number }> = ({ size = 1 }) => (
  <g transform={`scale(${size})`} strokeLinejoin="round">
    <path d="M20 0L-18 -16L-9 0Z" className={s.wing} />
    <path d="M20 0L-18 16L-9 0Z" className={s.fold} />
  </g>
);

/**
 * A plane that follows `path` and stays at the end of it, or disappears into
 * whatever it landed on. `loop` sends it round again.
 */
export const Flight: React.FC<{ path: string; delay?: number; secs?: number; size?: number; end?: 'stay' | 'land'; loop?: boolean }> = ({
  path,
  delay = 0,
  secs = 1.8,
  size,
  end = 'stay',
  loop = false,
}) => (
  <g className={s.flight} data-end={end} data-loop={loop} style={{ offsetPath: `path('${path}')`, ...vars({ '--delay': `${delay}s`, '--secs': `${secs}s` }) }}>
    <Plane size={size} />
  </g>
);

/** The sample product, with the business's name on it. `h` is its height. */
export const Cup: React.FC<{ x: number; y: number; h: number; name: string; className?: string }> = ({ x, y, h, name, className }) => {
  const lines = toLines(name);
  const size = Math.min(h * 0.12, fitLines(lines, h * 0.47, h * 0.3));
  return (
    <g className={className}>
      <image href={CUP} x={x} y={y} width={h * 0.753} height={h} />
      {lines.map((line, i) => (
        <text key={i} x={x + h * 0.377} y={y + h * 0.61 + (i - (lines.length - 1) / 2) * size + size * 0.35} textAnchor="middle" fontSize={size} className={s.cupName}>
          {line}
        </text>
      ))}
    </g>
  );
};

export const Button: React.FC<{ x: number; y: number; w: number; h?: number; label: string; className?: string; delay?: number }> = ({
  x,
  y,
  w,
  h = 62,
  label,
  className = '',
  delay = 0,
}) => (
  <g className={`${s.button} ${className}`} style={vars({ '--delay': `${delay}s` })}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} />
    <text x={x + w / 2} y={y + h / 2 + h * 0.14} textAnchor="middle" fontSize={h * 0.4}>
      {label}
    </text>
  </g>
);

export type Look = 'gold' | 'white' | 'ink';

/** Where planes should aim: the middle of the page's button. */
export const TARGET = { x: 165, y: 361 };

/** The sample landing page, 600 by 440. `x`, `y` and `w` place it on the board. */
export const LandingPage: React.FC<{
  name: string;
  look?: Look;
  x?: number;
  y?: number;
  w?: number;
  headline?: [string, string, string];
  sub?: string;
  action?: string;
  className?: string;
  pulse?: boolean;
}> = ({
  name,
  look = 'gold',
  x = 0,
  y = 0,
  w = 600,
  headline = ['Your first', 'cup is', 'on us.'],
  sub = 'Pop in any morning this week.',
  action = 'Get my free cup',
  className = '',
  pulse = false,
}) => (
  <svg x={x} y={y} width={w} height={(w / 600) * 440} viewBox="0 0 600 440" className={className} data-look={look} data-pulse={pulse}>
    <rect width="600" height="440" className={s.sheet} />
    {look !== 'gold' && <circle cx="477" cy="236" r="148" className={s.sun} />}
    <text x="34" y="56" fontSize={Math.min(24, 300 / (Array.from(name).length * 0.62))} className={s.brand}>
      {name}
    </text>
    {headline.map((line, i) => (
      <text key={i} x="31" y={146 + i * 58} fontSize="61" className={s.headline}>
        {line}
      </text>
    ))}
    <text x="34" y="305" fontSize="20" className={s.sub}>
      {sub}
    </text>
    <Button x={34} y={330} w={262} label={action} />
    <Cup x={346} y={62} h={330} name={name} className={s.pageCup} />
  </svg>
);

/** What a visitor is thinking. `x` and `y` are the tip of its tail. */
export const Bubble: React.FC<{ x: number; y: number; w: number; text: string; delay?: number }> = ({ x, y, w, text, delay = 0 }) => (
  <g className={s.bubble} style={vars({ '--delay': `${delay}s` })}>
    <path d={`M${x} ${y}l-6 -24h-${w / 2 - 6}v-58h${w}v58h-${w / 2 - 20}z`} />
    <text x={x} y={y - 44} textAnchor="middle" fontSize="25">
      {text}
    </text>
  </g>
);
