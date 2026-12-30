'use client';

import React, { useEffect, useState } from 'react';
import { Brand, GOLD, INK, WHITE } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { SAMPLE_NAME } from './content';
import { SearchBar, Shot } from './Pieces';
import s from './Search.module.css';

/* Searches over a field of marigolds. The shop climbs each one by itself, and a click moves it on. */

const SEARCHES: { typed: string; photo: string; line: string; others: { name: string; line: string; photo: string }[] }[] = [
  {
    typed: 'birthday flowers',
    photo: 'seo/bunch',
    line: 'Bright bunches, there today',
    others: [
      { name: 'City Blooms', line: 'Order by phone', photo: 'seo/peonies' },
      { name: 'Rose & Co', line: 'Roses and vases', photo: 'seo/rose' },
    ],
  },
  {
    typed: 'wedding garlands',
    photo: 'seo/garlands',
    line: 'Strung fresh that morning',
    others: [
      { name: 'Forever Events', line: 'Halls and tents', photo: 'seo/wedding' },
      { name: 'City Blooms', line: 'Closed on Sundays', photo: 'seo/seller' },
    ],
  },
  {
    typed: 'flowers near me',
    photo: 'seo/wrapped',
    line: 'Two streets away, open now',
    others: [
      { name: 'Rose & Co', line: '9 km away', photo: 'seo/vase' },
      { name: 'City Blooms', line: '12 km away', photo: 'seo/roses' },
    ],
  },
];
const ROW = 86;

export const SearchHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  // Three beats to a search: third place, second, then the top
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setBeat((n) => n + 1), beat % 3 === 2 ? 2800 : 1300);
    return () => window.clearTimeout(timer);
  }, [on, playing, beat]);

  const search = SEARCHES[Math.floor(beat / 3) % SEARCHES.length];
  const place = 2 - (beat % 3);
  const rows = [
    ...search.others.map((other, i) => ({ ...other, at: i < place ? i : i + 1, ours: false })),
    { name, line: search.line, photo: search.photo, at: place, ours: true },
  ];

  return (
    <div className={`${k.scene} ${s.wall}`} data-on={on} aria-hidden>
      <svg viewBox="80 88 440 332" preserveAspectRatio="xMidYMid meet" className={s.stage} onClick={() => setBeat((n) => n + 1)}>
        <SearchBar x={92} y={92} w={416} h={60} typed={search.typed} size={25} />
        <g key={search.typed} className={k.arrive}>
          {rows.map(({ name: who, line, photo, at, ours }) => (
            <g key={ours ? 'ours' : who} className={s.row} style={{ transform: `translate(92px, ${164 + at * ROW}px)` }}>
              <rect width="416" height="80" fill={ours ? INK : WHITE} />
              <Shot photo={photo} w={80} />
              <Brand x={98} y={37} width={250} size={24} name={who} fill={ours ? WHITE : INK} />
              <text x="98" y="61" fontSize="17" fill={ours ? WHITE : INK} className={k.plain}>
                {line}
              </text>
              <text x="396" y="53" textAnchor="end" fontSize="38" fill={ours ? GOLD : INK} className={k.head}>
                {at + 1}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className={s.floor} />
    </div>
  );
};
