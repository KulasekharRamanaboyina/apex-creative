import React from 'react';
import type { LogoStyle, SymbolId } from './content';
import s from './Brand.module.css';

const SHAPES: Record<SymbolId, string[]> = {
  cup: ['M8 22H70V52A31 31 0 0 1 8 52Z', 'M75 28H78A17 17 0 0 1 78 62H72V52H77A7 7 0 0 0 77 38H75Z', 'M8 88H70V96H8Z'],
  arch: ['M8 94V50A42 42 0 0 1 92 50V94H68V52A18 18 0 0 0 32 52V94Z', 'M40 94V54A10 10 0 0 1 60 54V94Z'],
  weight: ['M2 38H14V62H2Z', 'M17 20H34V80H17Z', 'M37 43H63V57H37Z', 'M66 20H83V80H66Z', 'M86 38H98V62H86Z'],
  cake: ['M12 46A38 38 0 0 1 88 46Z', 'M4 51H96V65H4Z', 'M20 70H80V92H20Z'],
};

/** A brand's symbol or initial. Takes its colour from the text colour around it. */
export const Mark: React.FC<{
  style: LogoStyle;
  symbol: SymbolId;
  name: string;
  /** Outline first, then fill in. */
  draw?: boolean;
  className?: string;
}> = ({ style, symbol, name, draw = false, className = '' }) => (
  <svg viewBox="0 0 100 100" className={`${s.mark} ${className}`} data-draw={draw} aria-hidden>
    {style === 'symbol' ? (
      SHAPES[symbol].map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ '--i': i } as React.CSSProperties} />
      ))
    ) : (
      <text x="50" y="86" textAnchor="middle" className={s.initial}>
        {(Array.from(name)[0] ?? '').toUpperCase()}
      </text>
    )}
  </svg>
);

/** Shrinks long names so they stay on one line: the em size that fits `width` em. */
export const fitName = (name: string, width: number, max: number) => Math.min(max, width / (Array.from(name).length * 0.64));
