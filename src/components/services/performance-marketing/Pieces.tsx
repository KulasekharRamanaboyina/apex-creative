import React from 'react';
import { GOLD, INK, WHITE } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import type { Ad } from './content';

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

export type Art = Ad | 'light' | 'stairs' | 'five' | 'low';
/** `strip` is the band under the photo. Without one the line sits on the photo itself. */
const LOOK: Record<Art, { photo: string; line: string; fg: string; strip?: string; at?: string }> = {
  shoe: { photo: 'pair', line: 'Fresh pair.', fg: INK, strip: GOLD },
  grass: { photo: 'feetup', line: 'Feet up.', fg: INK, strip: GOLD },
  offer: { photo: 'dark', line: '20% off.', fg: WHITE, strip: INK },
  light: { photo: 'stones', line: 'So light.', fg: INK },
  stairs: { photo: 'steps', line: 'Skip the lift.', fg: WHITE, strip: INK, at: 'xMidYMax' },
  five: { photo: 'petals', line: 'Take five.', fg: INK, strip: GOLD, at: 'xMidYMax' },
  low: { photo: 'low', line: 'Get down.', fg: INK, strip: WHITE, at: 'xMidYMax' },
};
export const photoOf = (ad: Art) => LOOK[ad].photo;

/** One of the shop's ads, at any size. */
export const AdArt: React.FC<{ ad: Art; w: number; h: number; size?: number; at?: string }> = ({ ad, w, h, size = 24, at }) => {
  const { photo, line, fg, at: usual, ...look } = LOOK[ad];
  // A wide ad has no height to spare for a band
  const strip = w > h ? undefined : look.strip;
  const foot = size * 1.9;
  return (
    <>
      <Shot photo={photo} w={w} h={strip ? h - foot : h} at={at ?? usual} />
      {strip && <rect y={h - foot} width={w} height={foot} fill={strip} />}
      <text x={size * 0.6} y={h - foot / 2 + size * 0.35} fontSize={size} fill={fg} className={k.head}>
        {line}
      </text>
    </>
  );
};
