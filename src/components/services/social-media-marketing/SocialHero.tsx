'use client';

import React, { useEffect, useState } from 'react';
import { GOLD, INK, WHITE } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { fitLines, toLines } from '../story/lines';
import { SAMPLE_NAME } from './content';
import { Avatar, Heart, Shot, type Photo } from './Pieces';
import s from './Social.module.css';

/* The bakery's page, filling the stage. Posts get liked and swapped by themselves, and a click on one does the same. */

const SPOTS = [0, 1, 2, 3, 5, 6, 7, 8]; // the middle one is the profile
const START: Photo[] = ['bread', 'cupcake', 'baker', 'whitecake', 'cake', 'slice', 'naked', 'pastries'];
const SPARE: Photo[] = ['flour', 'wedge', 'darkcup', 'cookies'];
const ORDER = [3, 1, 4, 6, 2, 0, 7, 5];
const SIZE = 197;

interface Feed {
  posts: Photo[];
  spare: Photo[];
  /** Which post was liked last, and how many likes there have been. */
  liked: number | null;
  count: number;
}

export const SocialHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  const [feed, setFeed] = useState<Feed>({ posts: START, spare: SPARE, liked: null, count: 0 });
  const like = (pick: (count: number) => number) =>
    setFeed(({ posts, spare, count }) => {
      const spot = pick(count);
      return { posts: posts.map((post, i) => (i === spot ? spare[0] : post)), spare: [...spare.slice(1), posts[spot]], liked: spot, count: count + 1 };
    });

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => like((count) => ORDER[count % ORDER.length]), 1700);
    return () => window.clearTimeout(timer);
  }, [on, playing, feed]);

  const lines = toLines(name);
  const em = Math.min(31, fitLines(lines, 168, 74));

  return (
    <div className={`${k.scene} ${s.wall}`} data-on={on} aria-hidden>
      <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className={s.stage}>
        <rect width="600" height="600" fill={WHITE} />
        {feed.posts.map((photo, i) => {
          const x = (SPOTS[i] % 3) * 201.5;
          const y = Math.floor(SPOTS[i] / 3) * 201.5;
          return (
            <g key={SPOTS[i]} className={s.tile} onClick={() => like(() => i)}>
              <g key={photo} className={feed.count ? s.fresh : undefined}>
                <Shot photo={photo} x={x} y={y} w={SIZE} at={photo === 'baker' ? 'xMidYMin' : 'xMidYMid'} />
              </g>
              {feed.liked === i && (
                <g key={feed.count} className={s.heart}>
                  <Heart x={x + SIZE / 2} y={y + SIZE / 2} scale={3.4} />
                </g>
              )}
            </g>
          );
        })}
        <g transform="translate(201.5 201.5)">
          <rect width={SIZE} height={SIZE} fill={INK} />
          <Avatar x={36} y={38} r={21} name={name} />
          <g transform="translate(168 38)">
            <Heart x={0} y={0} scale={1.1} stroke={GOLD} />
          </g>
          <text fontSize={em} fill={WHITE} className={k.head}>
            {lines.map((line, i) => (
              <tspan key={i} x="15" y={106 + (i - (lines.length - 1) / 2) * em + em * 0.35}>
                {line}
              </tspan>
            ))}
          </text>
          <text x="15" y="180" fontSize="17" fill={WHITE} className={k.plain}>
            {(1286 + feed.count).toLocaleString('en-US')} likes today
          </text>
        </g>
      </svg>
      <div className={s.floor} />
    </div>
  );
};
