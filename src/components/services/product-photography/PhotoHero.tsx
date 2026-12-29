'use client';

import React, { useEffect, useState } from 'react';
import { Scene } from '../story/Scene';
import { CAMERA, FRONT, LENS, SAMPLE_NAME, SIDE } from './content';
import { fitLines, toLines } from '../story/lines';
import { Product } from './Product';
import s from './Photo.module.css';

/* A cover shoot: every flash puts another product in front of the name and leaves a print
   behind. It shoots by itself, and a click anywhere on the cover takes the next one. */

const SHOTS = [
  { item: FRONT, h: 34 },
  { item: SIDE, h: 34 },
  { item: CAMERA, h: 26 },
  { item: LENS, h: 34 },
];
const EVERY = 3400;
/** Prints left lying around, half on each side. */
const PRINTS = 4;

export const PhotoHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name }) => {
  const [shot, setShot] = useState(0);
  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setShot((n) => n + 1), EVERY);
    return () => window.clearTimeout(timer);
  }, [on, playing, shot]);

  const prints = Array.from({ length: Math.min(shot, PRINTS) }, (_, i) => shot - 1 - i).reverse();
  const { item, h } = SHOTS[shot % SHOTS.length];
  // One line across the top like a magazine, or stacked when that comes out bigger
  const whole = [name || SAMPLE_NAME];
  const stacked = toLines(whole[0]);
  const lines = fitLines(stacked, 46, 8.6) > fitLines(whole, 46, 8.6) ? stacked : whole;

  return (
    <Scene on={on} className={s.scene}>
      <div className={s.cover} data-playing={playing} onClick={() => setShot((n) => n + 1)}>
        <div className={s.masthead}>
          <p className={s.coverName} style={{ fontSize: `${fitLines(lines, 46, 8.6)}em` }}>
            {lines.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </p>
        </div>
        {prints.map((n) => (
          <div key={n} className={s.print} data-side={n % 2 ? 'right' : 'left'} style={{ '--turn': `${((n * 37) % 17) - 8}deg` } as React.CSSProperties}>
            <Product item={SHOTS[n % SHOTS.length].item} h={SHOTS[n % SHOTS.length].h * 0.24} />
          </div>
        ))}
        <div key={`shot-${shot}`} className={s.coverShot} data-first={shot === 0}>
          <Product item={item} h={lines.length > 1 ? h * 0.86 : h} />
        </div>
        <span key={`flash-${shot}`} className={s.flash} data-first={shot === 0} />
        <span key={`finder-${shot}`} className={s.finder}>
          <i />
          <i />
          <i />
          <i />
        </span>
        <span key={`shutter-${shot}`} className={s.shutter} data-first={shot === 0} />
      </div>
    </Scene>
  );
};
