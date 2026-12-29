'use client';

import React, { useEffect, useState } from 'react';
import { Scene } from '../story/Scene';
import { SAMPLE_NAME, type Kind, type Tint } from './content';
import { Bag, Brand, Product, vars } from './Pieces';
import s from './Shop.module.css';

/* The shop window. Things sell by themselves, and a click on one puts it in the bag too. */

const WINDOW: { kind: Kind; tint: Tint; x: number; y: number; h: number }[] = [
  { kind: 'tee', tint: 'white', x: 138, y: 158, h: 200 },
  { kind: 'tote', tint: 'gold', x: 325, y: 162, h: 216 },
  { kind: 'cap', tint: 'white', x: 488, y: 164, h: 74 },
  { kind: 'mug', tint: 'gold', x: 484, y: 272, h: 106 },
];
const ORDER = [1, 3, 0, 2];
const BAG = { x: 536, y: 398 };

export const ShopHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  const [sold, setSold] = useState<{ id: number; item: number; clicked: boolean }[]>([]);
  const count = sold.at(-1)?.id ?? 0;
  const sell = (pick: (id: number) => number, clicked: boolean) =>
    setSold((all) => {
      const id = (all.at(-1)?.id ?? 0) + 1;
      return [...all.slice(-5), { id, item: pick(id), clicked }];
    });

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setInterval(() => sell((id) => ORDER[id % ORDER.length], false), 1900);
    return () => window.clearInterval(timer);
  }, [on, playing]);

  return (
    <Scene on={on} className={s.scene}>
      <div>
        <svg viewBox="0 0 600 440" className={s.board} data-playing={playing}>
          <rect width="600" height="440" fill="#ffc900" />
          <Brand x={300} y={57} width={540} size={46} name={name} anchor="middle" />
          {/* The window */}
          <rect x="24" y="84" width="552" height="296" fill="#080908" />
          <rect x="400" y="240" width="176" height="8" fill="#f5f3ef" />
          {WINDOW.map(({ kind, tint, x, y, h }, i) => (
            <g key={kind} className={s.forSale} onClick={() => sell(() => i, true)}>
              <Product kind={kind} tint={tint} x={x} y={y} h={h} name={name} />
            </g>
          ))}
          {/* The awning */}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${14 + i * 52} 78h52v42a26 26 0 0 1 -52 0z`} fill={i % 2 ? '#ffffff' : '#ffc900'} className={s.stripe} />
          ))}
          <text x="24" y="420" fontSize="25" className={s.head}>
            Open 24 hours
          </text>
          {sold.map(({ id, item, clicked }) => {
            const { kind, tint, x, y, h } = WINDOW[item];
            return (
              <g key={id} data-live={clicked} className={s.across} style={vars({ '--dx': `${BAG.x - x}px` })}>
                <g className={s.down} style={vars({ '--dy': `${BAG.y - y - h / 2}px` })}>
                  <Product kind={kind} tint={tint} x={x} y={y} h={h} name={name} />
                </g>
              </g>
            );
          })}
          <g transform={`translate(${BAG.x} ${BAG.y})`}>
            <Bag count={count} />
          </g>
        </svg>
      </div>
    </Scene>
  );
};
