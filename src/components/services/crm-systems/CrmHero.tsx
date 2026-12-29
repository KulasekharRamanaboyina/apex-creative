'use client';

import React, { useEffect, useState } from 'react';
import { Scene } from '../story/Scene';
import { NAMES, SAMPLE_NAME, type Who } from './content';
import { Brand, Door, Photo } from './Pieces';
import s from './Crm.module.css';

/* A street of front doors. They open one by one, and a click on one opens it too. */

const STREET: Who[] = ['tom', 'maya', 'sam', 'kofi', 'june', 'priya', 'leo', 'ines'];
const KNOCKS = [2, 5, 0, 7, 3, 4, 1, 6];
/** The doors that stand open to begin with. */
const START = [1, 6];

export const CrmHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typedName }) => {
  const name = typedName || SAMPLE_NAME;
  const [open, setOpen] = useState(START);
  const all = open.length === STREET.length;

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(
      () => setOpen((now) => (now.length === STREET.length ? [] : [...now, KNOCKS.find((i) => !now.includes(i))!])),
      all ? 3800 : 1300,
    );
    return () => window.clearTimeout(timer);
  }, [on, playing, open, all]);

  return (
    <Scene on={on} className={s.scene}>
      <div>
        <svg viewBox="0 0 600 440" className={s.board} data-playing={playing}>
          <rect width="600" height="440" fill="#e4e1d9" />
          <rect width="600" height="64" fill="#080908" />
          <Brand x={28} y={43} width={300} size={33} name={name} fill="#ffffff" />
          <text x="572" y="41" textAnchor="end" fontSize="22" fill="#ffc900" className={s.head}>
            {all ? 'Everyone answered' : `${open.length} of ${STREET.length} answered`}
          </text>
          {STREET.map((who, i) => {
            const isOpen = open.includes(i);
            const dark = (i + Math.floor(i / 4)) % 2 === 0;
            return (
              <g
                key={who}
                transform={`translate(${32 + (i % 4) * 142} ${83 + Math.floor(i / 4) * 178})`}
                className={s.house}
                data-door={isOpen ? 'open' : 'shut'}
                onClick={() => setOpen((now) => (now.includes(i) ? now.filter((n) => n !== i) : [...now, i]))}
              >
                <rect x="-6" y="-6" width="122" height="151" fill="#080908" />
                <svg width="110" height="145" viewBox="0 0 110 145">
                  <rect width="110" height="145" fill="#ffc900" />
                  <g className={s.guest} data-in={isOpen}>
                    <Photo who={who} w={110} h={145} bg="none" span={420} />
                  </g>
                  <g className={s.door} data-open={isOpen}>
                    <Door x={0} y={-6} w={110} fill={dark ? '#2b2d2a' : '#ffffff'} lines={dark ? '#ffffff' : '#080908'} className={s.panels} />
                  </g>
                </svg>
                {/* The doormat */}
                <rect x="-6" y="145" width="122" height="25" fill={isOpen ? '#ffffff' : '#d3cfc6'} className={s.mat} />
                <text x="55" y="163.5" textAnchor="middle" fontSize="18" className={`${s.head} ${s.mat}`} style={{ opacity: isOpen ? 1 : 0 }}>
                  {NAMES[who]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Scene>
  );
};
