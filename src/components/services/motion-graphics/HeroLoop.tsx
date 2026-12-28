'use client';

import React from 'react';
import { fitWords } from '../story/Scene';
import { SAMPLE_NAME } from './content';
import { heightAt, round, useBeat } from './motion';
import s from './Motion.module.css';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

/* ---- The ball bounces in, leaving every frame behind it ---- */
const FLOOR = 640;
const R = 105;
const TRAIL = Array.from({ length: 17 }, (_, i) => {
  const t = i / 17;
  return { t, x: round(-90 + 870 * t, 1), y: round(FLOOR - R - 470 * heightAt(t), 1) };
});

const Bounce = () => (
  <svg viewBox="0 0 1000 760" preserveAspectRatio="xMidYMid slice">
    <rect className={s.floor} x="-600" y={FLOOR} width="2200" height="14" />
    {TRAIL.map((p, i) => (
      <circle key={i} className={s.ghost} cx={p.x} cy={p.y} r={R} style={{ '--at': p.t } as React.CSSProperties} />
    ))}
    <g className={s.across}>
      <g className={s.down}>
        <circle className={s.ball} cx="780" cy={FLOOR - R} r={R} />
      </g>
    </g>
  </svg>
);

/* ---- The visitor's name ---- */
const Name: React.FC<{ name: string }> = ({ name }) => {
  let i = 0;
  return (
    <p style={{ fontSize: `min(${round(fitWords(name, 88, 21), 2)}cqi, 27cqb)` }}>
      {name.split(/\s+/).map((word, w) => (
        <span key={w}>
          {Array.from(word).map((letter, l) => (
            <i key={l} style={at(i++)}>
              {letter}
            </i>
          ))}
        </span>
      ))}
    </p>
  );
};

/* ---- Tiles that turn in a wave ---- */
const SHAPES = ['M-100 -100H100A200 200 0 0 1 -100 100Z', 'M-100 0A100 100 0 0 1 100 0Z', 'M-100 -100H0A100 100 0 0 1 0 100H-100Z'];
const Tiles = () => (
  <svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
    {Array.from({ length: 20 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      return (
        <g key={i} className={s.fixed} transform={`translate(${col * 200 + 100} ${row * 200 + 100}) rotate(${((col * 3 + row * 2) % 4) * 90})`}>
          <path className={s.tile} d={SHAPES[(col + row * 2) % 3]} data-tint={(col * 2 + row) % 3} style={at(col + row)} />
        </g>
      );
    })}
  </svg>
);

/* ---- Half rings that swing round into place ---- */
const Rings = () => (
  <svg viewBox="0 0 1000 760" preserveAspectRatio="xMidYMid slice">
    {[110, 190, 270, 350, 430, 510, 590].map((r, i) => (
      <path key={r} className={s.ring} d={`M${500 - r} 400A${r} ${r} 0 0 1 ${500 + r} 400`} data-odd={i % 2 === 1} style={at(i)} />
    ))}
    <circle className={s.core} cx="500" cy="400" r="58" />
  </svg>
);

const SCENES = 4;

/** The hero image: four short animations, each one wiping in over the last. */
export const HeroLoop: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name }) => {
  const beat = useBeat(on && playing, 2900);
  const shown = beat === 0 ? [0] : [beat - 1, beat];

  return (
    <div className={s.hero} data-on={on} aria-hidden>
      {on &&
        shown.map((n) => (
          <div key={n} className={s.heroScene} data-scene={n % SCENES} data-first={n === 0}>
            {n % SCENES === 0 && <Bounce />}
            {n % SCENES === 1 && <Name name={name || SAMPLE_NAME} />}
            {n % SCENES === 2 && <Tiles />}
            {n % SCENES === 3 && <Rings />}
          </div>
        ))}
    </div>
  );
};
