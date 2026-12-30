'use client';

import React, { useEffect, useState } from 'react';
import { Brand, Button, GOLD, INK, WHITE, delay } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { PRICE, SAMPLE_NAME } from './content';
import { AdArt, Shot, type Art } from './Pieces';
import s from './Ads.module.css';

/* Someone scrolls past the shop's ads, and people buy. It runs by itself, and a click scrolls to the next one. */

const FEED: Art[] = ['stairs', 'shoe', 'five', 'grass', 'offer', 'low', 'light'];
const BUYERS = [
  ['neha', 'Neha'],
  ['vikram', 'Vikram'],
  ['usha', 'Usha'],
  ['karan', 'Karan'],
  ['priya', 'Priya'],
];
/** The screen behind the phone's frame, which is see-through there. */
const SCREEN = { x: 204, y: 65, w: 192, h: 404 };

const Post: React.FC<{ ad: Art; name: string }> = ({ ad, name }) => (
  <>
    <rect width={SCREEN.w} height={SCREEN.h} fill={WHITE} />
    <circle cx="25" cy="39" r="12" fill={GOLD} />
    <text x="25" y="44" textAnchor="middle" fontSize="14" className={k.head}>
      {Array.from(name)[0]?.toUpperCase()}
    </text>
    <Brand x={44} y={44} width={112} size={14} name={name} />
    <text x="180" y="44" textAnchor="end" fontSize="11" className={k.soft}>
      Ad
    </text>
    <g transform="translate(0 60)">
      <AdArt ad={ad} w={SCREEN.w} h={280} size={25} />
    </g>
    <Button x={14} y={350} w={164} h={38} label="Shop now" />
  </>
);

export const AdsHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  const [seen, setSeen] = useState(0);

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setSeen((n) => n + 1), 2600);
    return () => window.clearTimeout(timer);
  }, [on, playing, seen]);

  const [photo, buyer] = BUYERS[seen % BUYERS.length];

  return (
    <div className={`${k.scene} ${s.wall}`} data-on={on} aria-hidden>
      <svg viewBox="0 0 600 540" preserveAspectRatio="xMidYMid slice" className={s.stage} onClick={() => setSeen((n) => n + 1)}>
        <g>
          <Brand x={62} y={137} width={128} size={21} name={name} />
          <text x="61" y="176" fontSize="39" className={k.head}>
            ${((86 + seen) * PRICE).toLocaleString('en-US')}
          </text>
          <text x="62" y="197" fontSize="16" className={k.plain}>
            sold this month
          </text>
        </g>
        <clipPath id="ads-hero-screen">
          <rect width={SCREEN.w} height={SCREEN.h} rx="26" />
        </clipPath>
        <g transform={`translate(${SCREEN.x} ${SCREEN.y})`} clipPath="url(#ads-hero-screen)">
          {seen > 0 && <Post ad={FEED[(seen - 1) % FEED.length]} name={name} />}
          <g key={seen} className={seen > 0 ? s.scroll : undefined}>
            <Post ad={FEED[seen % FEED.length]} name={name} />
          </g>
        </g>
        <image href="/images/ads/hand.webp" x="40" y="23" width="512" height="512" style={{ pointerEvents: 'none' }} />
        <g key={seen} transform="translate(414 150)">
          <g className={k.popped} style={delay(0.9)}>
            <Shot photo={photo} w={124} h={116} />
            <rect y="116" width="124" height="56" fill={INK} />
            <text x="12" y="140" fontSize="18" fill={WHITE} className={k.head}>
              {buyer}
            </text>
            <text x="12" y="159" fontSize="14" fill={WHITE} className={k.plain}>
              bought a pair
            </text>
          </g>
        </g>
      </svg>
      <div className={s.floor} />
    </div>
  );
};
