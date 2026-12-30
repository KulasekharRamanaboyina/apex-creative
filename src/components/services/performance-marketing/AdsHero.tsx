'use client';

import React, { useEffect, useState } from 'react';
import { GOLD, INK, MIST, Tick, WHITE, delay, vars } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { fitLines, toLines } from '../story/lines';
import { SAMPLE_NAME } from './content';
import { AdArt, Shoe, Shot } from './Pieces';
import s from './Ads.module.css';

/* A wall of one shop's ads. They sell by themselves, and a click on one sells a pair too. */

const COLUMN = 197;
/* Narrow stages crop the wall's sides, so words and tags stay between 104 and 496 across. */
const LIVE: { id: string; x: number; y: number; h: number; tag: number; art: React.ReactNode }[] = [
  { id: 'grass', x: 0, y: 92, h: 254, tag: 104, art: <g><AdArt ad="grass" w={COLUMN} h={254} size={21} at="xMidYMin" inset={102} /></g> },
  {
    id: 'shoe',
    x: 201.5,
    y: 148,
    h: 158,
    tag: 212,
    art: (
      <>
        <rect width={COLUMN} height="158" fill={GOLD} />
        <Shoe x={112} y={62} h={138} white turn={12} />
        <text x="12" y="146" fontSize="24" className={k.head}>
          Fresh pair.
        </text>
      </>
    ),
  },
  {
    id: 'run',
    x: 403,
    y: 66,
    h: 172,
    tag: 414,
    art: (
      <>
        <Shot photo="road" w={COLUMN} h={126} at="xMinYMid" />
        <rect y="126" width={COLUMN} height="46" fill={INK} />
        <text x="12" y="157" fontSize="22" fill={WHITE} className={k.head}>
          Late?
        </text>
      </>
    ),
  },
];
const ORDER = [0, 1, 0, 2];
const NAME = { w: 173, h: 40 };

export const AdsHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  const [sales, setSales] = useState<number[]>([0]);
  const sell = (tile: (count: number) => number) => setSales((all) => [...all, tile(all.length)]);

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => sell((count) => ORDER[count % ORDER.length]), 1900);
    return () => window.clearTimeout(timer);
  }, [on, playing, sales]);

  const live = sales[sales.length - 1];
  const pairs = sales.length + 85;
  const oneLine = NAME.w / (Array.from(name).length * 0.66);
  const lines = oneLine >= 18 ? [name] : toLines(name);
  const em = Math.min(27, lines.length > 1 ? fitLines(lines, NAME.w, NAME.h) : oneLine);

  return (
    <div className={`${k.scene} ${s.wall}`} data-on={on} aria-hidden>
      <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className={s.stage} data-playing={playing}>
        <rect width="600" height="440" fill={WHITE} />
        <g className={s.column} style={vars({ '--from': '60px', '--delay': '0s' })}>
          <Shot photo="road" x={0} y={0} w={COLUMN} h={87.5} at="xMaxYMax" />
          <rect y="350.5" width={COLUMN} height="90" fill={INK} />
          <Shoe x={112} y={428} h={150} />
        </g>
        <g className={s.column} style={vars({ '--from': '-60px', '--delay': '0.08s' })}>
          <rect x="201.5" width={COLUMN} height="87.5" fill={MIST} />
          <Shoe x={300} y={38} h={130} />
          <rect x="201.5" y="92" width={COLUMN} height="51.5" fill={INK} />
          <text fontSize={em} fill={WHITE} className={k.head}>
            {lines.map((line, i) => (
              <tspan key={i} x="213" y={117.75 + (i - (lines.length - 1) / 2) * em + em * 0.35}>
                {line}
              </tspan>
            ))}
          </text>
          {/* What the wall has sold */}
          <rect x="201.5" y="310.5" width={COLUMN} height="130" fill={INK} />
          <text x="213" y="350" fontSize="38" fill={GOLD} className={k.head}>
            ${(pairs * 40).toLocaleString('en-US')}
          </text>
          <text x="214" y="370" fontSize="16" fill={WHITE} className={k.plain}>
            sold this month
          </text>
        </g>
        <g className={s.column} style={vars({ '--from': '60px', '--delay': '0.16s' })}>
          <rect x="403" width={COLUMN} height="61.5" fill={GOLD} />
          <Shot photo="priya" x={403} y={242.5} w={COLUMN} h={198} />
        </g>
        {LIVE.map(({ id, x, y, h, tag, art }, i) => (
          <g key={id} className={s.tile} onClick={() => sell(() => i)}>
            <g className={s.column} style={vars({ '--from': i === 1 ? '-60px' : '60px', '--delay': `${i * 0.08}s` })}>
              <g transform={`translate(${x} ${y})`}>{art}</g>
              <rect x={x} y={y} width={COLUMN} height={h} fill={INK} className={s.dim} style={{ opacity: i === live ? 0 : 0.16 }} />
            </g>
            {i === live && (
              <g key={sales.length} transform={`translate(${tag} ${y + 12})`}>
                <g className={k.popped} style={delay(0.15)}>
                  <rect width="82" height="34" fill={i === 1 ? INK : WHITE} />
                  <Tick x={18} y={17} r={10} />
                  <text x="34" y="23" fontSize="17" fill={i === 1 ? WHITE : INK} className={k.head}>
                    Sold
                  </text>
                </g>
              </g>
            )}
          </g>
        ))}
      </svg>
      <div className={s.floor} />
    </div>
  );
};
