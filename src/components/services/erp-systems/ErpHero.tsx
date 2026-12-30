'use client';

import React, { useEffect, useState } from 'react';
import { GOLD, INK, WHITE, delay } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { SAMPLE_NAME } from './content';
import { Name, Shot } from './Pieces';
import s from './Erp.module.css';

/* One warehouse, looked at three ways. A click moves on to the next. */

interface Pin {
  value: string;
  text: string;
  /** The label's corner and width, and the spot in the photo it points at. */
  at: [number, number, number];
  to: [number, number];
  hot?: boolean;
}
/* Narrow stages crop the photo's sides, so everything stays between 104 and 496 across. */
const VIEWS: { label: string; pins: Pin[] }[] = [
  {
    label: 'Stock',
    pins: [
      { value: '96', text: 'lamps', at: [104, 164, 112], to: [138, 278] },
      { value: '240', text: 'headphones', at: [346, 156, 150], to: [392, 258] },
      { value: 'Only 18', text: 'backpacks left', at: [320, 270, 176], to: [462, 246], hot: true },
    ],
  },
  {
    label: 'Orders',
    pins: [
      { value: '12 orders', text: 'to pack today', at: [104, 164, 178], to: [150, 284] },
      { value: 'Order 1042', text: 'leaves at 4 pm', at: [292, 270, 204], to: [262, 326], hot: true },
    ],
  },
  {
    label: 'Money',
    pins: [
      { value: '$48,200', text: 'on the shelves', at: [330, 164, 166], to: [424, 284] },
      { value: '$900', text: 'paid this morning', at: [104, 180, 186], to: [244, 318], hot: true },
    ],
  },
];

export const ErpHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  const [view, setView] = useState(0);
  const next = () => setView((now) => (now + 1) % VIEWS.length);

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setView((now) => (now + 1) % VIEWS.length), 3400);
    return () => window.clearTimeout(timer);
  }, [on, playing, view]);

  return (
    <div className={`${k.scene} ${s.wall}`} data-on={on} aria-hidden>
      <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className={s.stage} data-playing={playing} onClick={next}>
        <g className={s.photo}>
          <Shot photo="racks" x={0} y={0} w={600} h={440} />
        </g>
        <rect x="104" y="92" width="392" height="50" fill={INK} />
        <Name x={118} y={117} w={162} h={40} size={24} name={name} fill={WHITE} />
        <rect width="68" height="34" y="100" fill={GOLD} className={k.moving} style={{ transform: `translateX(${286 + view * 68}px)` }} />
        {VIEWS.map(({ label }, i) => (
          <text key={label} x={320 + i * 68} y="123" textAnchor="middle" fontSize="16" fill={i === view ? INK : WHITE} className={i === view ? k.head : k.plain}>
            {label}
          </text>
        ))}
        <g key={`${on}-${view}`}>
          {VIEWS[view].pins.map(({ value, text, at: [x, y, w], to, hot }, i) => (
            <g key={value} className={s.pin} style={delay(0.1 + i * 0.18)}>
              <path d={`M${Math.min(Math.max(to[0], x + 16), x + w - 16)} ${y + 35}L${to[0]} ${to[1]}`} stroke={INK} strokeWidth="4" />
              <circle cx={to[0]} cy={to[1]} r="9" fill={hot ? GOLD : WHITE} stroke={INK} strokeWidth="4" />
              <rect x={x} y={y} width={w} height="70" fill={hot ? GOLD : WHITE} />
              <text x={x + 14} y={y + 34} fontSize="28" className={k.head}>
                {value}
              </text>
              <text x={x + 14} y={y + 57} fontSize="18" className={k.plain}>
                {text}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className={s.floor} />
    </div>
  );
};
