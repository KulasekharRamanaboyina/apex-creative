import React from 'react';
import { GOLD, INK, LINE, WHITE } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { ADS, type Ad } from './content';

/* The shoe shop's photos and ads. Everything is drawn on a 600 by 440 board. */

const src = (file: string) => `/images/ads/${file}.webp`;

/** A photo that fills its frame. `at` is which part stays in view, as an SVG alignment. */
export const Shot: React.FC<{ photo: string; x?: number; y?: number; w: number; h: number; at?: string }> = ({ photo, x = 0, y = 0, w, h, at = 'xMidYMid' }) => (
  <svg x={x} y={y} width={w} height={h}>
    <image href={src(photo)} width={w} height={h} preserveAspectRatio={`${at} slice`} />
  </svg>
);

/** The cut-out shoe, `h` tall around its middle. */
export const Shoe: React.FC<{ x: number; y: number; h: number; white?: boolean; turn?: number }> = ({ x, y, h, white = false, turn = 0 }) => (
  <image href={src(white ? 'shoe-white' : 'shoe-gold')} x={x - h * 0.45} y={y - h / 2} width={h * 0.9} height={h} transform={turn ? `rotate(${turn} ${x} ${y})` : undefined} />
);

const LOOK: Record<Ad, { bg: string; fg: string; strip: string }> = {
  shoe: { bg: GOLD, fg: INK, strip: GOLD },
  grass: { bg: GOLD, fg: INK, strip: WHITE },
  offer: { bg: '#232422', fg: WHITE, strip: '#232422' },
};

/** One of the three ads, at any size. Its line sits in a strip along the bottom, `inset` from the left. */
export const AdArt: React.FC<{ ad: Ad; w: number; h: number; size?: number; at?: string; inset?: number }> = ({ ad, w, h, size = 24, at, inset = size * 0.6 }) => {
  const { bg, fg, strip } = LOOK[ad];
  const foot = size * 1.9;
  const room = h - foot;
  return (
    <>
      <rect width={w} height={h} fill={bg} />
      {ad === 'grass' ? <Shot photo="feetup" w={w} h={room} at={at} /> : <Shoe x={w / 2} y={room / 2 + size * 0.2} h={Math.min(room * 0.94, w * 1.02)} white={ad === 'shoe'} />}
      <rect y={room} width={w} height={foot} fill={strip} />
      <text x={inset} y={room + foot / 2 + size * 0.35} fontSize={size} fill={fg} className={k.head}>
        {ADS.find(({ id }) => id === ad)?.line}
      </text>
    </>
  );
};

/** Grey bars that stand in for other people's words. */
export const Words: React.FC<{ x: number; y: number; widths: number[]; tall?: number; gap?: number; fill?: string }> = ({ x, y, widths, tall = 9, gap = 18, fill = LINE }) => (
  <path d={widths.map((w, i) => `M${x} ${y + i * gap}h${w}`).join('')} stroke={fill} strokeWidth={tall} />
);
