'use client';

import React, { useState } from 'react';
import { Scene } from '../story/Scene';
import { SAMPLE_NAME } from './content';
import { Flight, LandingPage, TARGET } from './Pieces';
import s from './Landing.module.css';

/* Planes keep gliding in to land on the button. A click throws one from there. */

const FLIGHTS = [
  `M-40 60C120 -20 300 40 330 150S230 330 ${TARGET.x} ${TARGET.y}`,
  `M640 90C520 160 500 330 400 330S380 210 450 220S340 372 ${TARGET.x} ${TARGET.y}`,
  `M260 -40C420 40 130 120 210 190S330 300 ${TARGET.x} ${TARGET.y}`,
  `M640 400C480 440 420 300 340 300S240 350 ${TARGET.x} ${TARGET.y}`,
];
/** Time between landings. */
const GAP = 1.3;

export const LandingHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name }) => {
  const [thrown, setThrown] = useState<{ id: number; x: number; y: number }[]>([]);
  const throwOne = (e: React.MouseEvent<SVGSVGElement>) => {
    const toBoard = e.currentTarget.getScreenCTM()?.inverse();
    if (!toBoard) return;
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(toBoard);
    setThrown((all) => [...all.slice(-7), { id: (all.at(-1)?.id ?? 0) + 1, x: Math.round(x), y: Math.round(y) }]);
  };

  return (
    <Scene on={on} className={s.scene}>
      <div>
        <svg viewBox="0 0 600 440" className={`${s.board} ${s.hero}`} data-playing={playing} onClick={throwOne}>
          <LandingPage name={name || SAMPLE_NAME} pulse />
          {FLIGHTS.map((path, i) => (
            <Flight key={i} path={path} delay={0.4 + i * GAP} secs={FLIGHTS.length * GAP} end="land" loop />
          ))}
          <g className={s.plusOne}>
            <circle cx={TARGET.x + 148} cy={TARGET.y - 24} r="24" />
            <text x={TARGET.x + 148} y={TARGET.y - 16} textAnchor="middle" fontSize="23">
              +1
            </text>
          </g>
          <g data-thrown>
            {thrown.map(({ id, x, y }) => (
              <Flight key={id} path={`M${x} ${y}C${x + 90} ${y - 130} ${TARGET.x + 170} ${TARGET.y - 150} ${TARGET.x} ${TARGET.y}`} secs={1.1} end="land" />
            ))}
          </g>
        </svg>
      </div>
    </Scene>
  );
};
