'use client';

import React, { useEffect, useRef } from 'react';
import { Scene } from '../story/Scene';
import type { Chart } from './content';
import { round } from './motion';
import s from './Numbers.module.css';

/* A hundred customers, one dot each. Every chart is the same hundred dots, standing somewhere else. */

const TOTAL = 100;
const VALUE = 72;
const CELL = 30;

type Point = [x: number, y: number];

/** Lined up in columns, so they light up from left to right. */
const crowd = Array.from({ length: TOTAL }, (_, i): Point => [15 + Math.floor(i / 5) * CELL, 305 + (i % 5) * CELL]);

/** Two piles of the same width, built from the ground up. */
const PILE = 8;
const FLOOR = 385;
const piles = Array.from({ length: TOTAL }, (_, i): Point => {
  const back = i < VALUE;
  const n = back ? i : i - VALUE;
  return [(back ? 45 : 345) + (n % PILE) * CELL, FLOOR - Math.floor(n / PILE) * CELL];
});

/** Three circles, numbered clockwise from the top. */
const ring = [
  { r: 204, count: 40 },
  { r: 172, count: 33 },
  { r: 140, count: 27 },
]
  .flatMap(({ r, count }) => Array.from({ length: count }, (_, i) => ({ r, turn: (i + 0.5) / count })))
  .sort((a, b) => a.turn - b.turn)
  .map(({ r, turn }): Point => [round(300 + r * Math.sin(turn * 2 * Math.PI), 1), round(220 - r * Math.cos(turn * 2 * Math.PI), 1)]);

const PLACES: Record<Chart, Point[]> = { people: crowd, bars: piles, ring };

/** When the first dot lights up and how far apart they are, in ms. The stylesheet uses the same. */
const LIGHT = 1100;
const EACH = 24;

/** Climbs by one as each dot lights up. The finished number is what's on the page to begin with. */
const Count: React.FC<{ run: boolean; playing: boolean }> = ({ run, playing }) => {
  const ref = useRef<SVGTSpanElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!run || !el) return;
    const show = () => {
      el.textContent = String(Math.max(0, Math.min(VALUE, Math.floor((elapsed.current - LIGHT) / EACH) + 1)));
    };
    show();
    if (!playing) return;
    let last: number | null = null;
    let frame = requestAnimationFrame(function tick(time) {
      elapsed.current += time - (last ?? time);
      last = time;
      show();
      if (elapsed.current < LIGHT + VALUE * EACH) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [run, playing]);
  return <tspan ref={ref}>{VALUE}</tspan>;
};

const Caption: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => (
  <g className={s.caption} data-on={on}>
    {children}
  </g>
);

export const NumbersScene: React.FC<{ on: boolean; playing: boolean; chart: Chart; reduceMotion: boolean }> = ({
  on,
  playing,
  chart,
  reduceMotion,
}) => (
  <Scene on={on} className={s.scene}>
    <svg
      key={String(on)}
      viewBox="0 0 600 440"
      className={s.stage}
      data-playing={playing}
      style={{ '--light': `${LIGHT}ms`, '--each': `${EACH}ms` } as React.CSSProperties}
    >
      {PLACES[chart].map(([x, y], i) => (
        <g key={i} className={s.place} style={{ '--i': i, transform: `translate(${x}px, ${y}px)` } as React.CSSProperties}>
          <g className={i < VALUE ? s.back : s.gone}>
            <circle r="12.5" />
            {i < VALUE && <path d="M-4 -4.5v4M4 -4.5v4M-4.5 4q4.5 4 9 0" />}
          </g>
        </g>
      ))}

      <text className={s.number} data-chart={chart}>
        <Count run={on && !reduceMotion} playing={playing} />
        <tspan className={s.percent}>%</tspan>
      </text>

      <Caption on={chart === 'people'}>
        <text x="368" y="122">out of 100</text>
        <text x="368" y="168">customers</text>
        <text x="368" y="214">came back</text>
      </Caption>
      <Caption on={chart === 'bars'}>
        <text x="330" y="262" className={s.rest}>
          {TOTAL - VALUE}
        </text>
        <text x="32" y="434">came back</text>
        <text x="332" y="434">didn’t</text>
      </Caption>
      <Caption on={chart === 'ring'}>
        <text x="300" y="270" textAnchor="middle" className={s.small}>of customers</text>
        <text x="300" y="298" textAnchor="middle" className={s.small}>came back</text>
      </Caption>
      <text x="600" y="16" textAnchor="end" className={s.note}>
        Example only
      </text>
    </svg>
  </Scene>
);
