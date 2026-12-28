import React from 'react';
import s from './Guidelines.module.css';

/* The rulebook: four rules, and each one does what it says. */

const WIDTH = 294;
const HEIGHT = 178;
/** Keeps the title on one line, whatever the business is called. */
const fitTitle = (text: string) => Math.min(56, 600 / (Array.from(text).length * 0.62));

const Rule: React.FC<{ at: number; rule: string; time?: string; dark?: boolean; children: React.ReactNode }> = ({ at, rule, time, dark, children }) => (
  <g className={s.tile} style={{ '--i': at } as React.CSSProperties}>
    <svg x={(at % 2) * (600 - WIDTH)} y={72 + Math.floor(at / 2) * (440 - 72 - HEIGHT)} width={WIDTH} height={HEIGHT} className={dark ? s.dark : s.light}>
      <rect width={WIDTH} height={HEIGHT} className={s.back} />
      {children}
      <text x="18" y="158" className={s.rule}>
        {rule}
      </text>
      {time && (
        <text x={WIDTH - 18} y="33" textAnchor="end" className={s.time}>
          {time}
        </text>
      )}
    </svg>
  </g>
);

export const Guidelines: React.FC<{ name: string; playing: boolean }> = ({ name, playing }) => {
  const title = `How ${name} moves`;
  return (
    <svg viewBox="0 0 600 440" className={s.book} data-playing={playing}>
      <text y="48" className={s.title} style={{ fontSize: fitTitle(title) }}>
        {title}
      </text>

      <Rule at={0} rule="Land with a bounce" time="1.2s" dark>
        {/* The dot follows this line exactly */}
        <path className={s.trail} d="M-30 -16Q18 -16 66.5 94Q115 -34 163 94Q194 42 225 94" />
        <g className={s.along}>
          <g className={s.bounce}>
            <circle cx="225" cy="94" r="26" className={s.gold} />
            <path className={s.face} d="M217 84v9M233 84v9M216 102q9 8 18 0" />
          </g>
        </g>
      </Rule>

      <Rule at={1} rule="Stretch into a run" time="0.4s">
        <circle cx="50" cy="82" r="23" className={s.ghost} />
        <path className={s.trail} d="M84 82H206" />
        <g className={s.run}>
          <circle cx="244" cy="82" r="26" className={s.gold} />
          <path className={s.face} d="M240 72v9M256 72v9M239 90q9 8 18 0" />
        </g>
      </Rule>

      <Rule at={2} rule="Keep buttons quick" time="0.2s">
        <g className={s.press}>
          <rect x="62" y="48" width="156" height="60" rx="30" className={s.ink} />
          <text x="140" y="87" textAnchor="middle" className={s.label}>
            Order
          </text>
          <g className={s.done}>
            <rect x="62" y="48" width="156" height="60" rx="30" className={s.gold} />
            <path className={s.tick} d="M125 79l11 11 21-23" />
          </g>
        </g>
        <path className={s.pointer} d="M190 74v46l12-11 9 20 12-5-9-20h17z" />
      </Rule>

      <Rule at={3} rule="Never spin" dark>
        <g className={s.spin}>
          <circle cx="147" cy="70" r="40" className={s.white} />
          <path className={s.face} d="M128 54l12 12M140 54l-12 12M154 54l12 12M166 54l-12 12M133 88q7-9 14 0t14 0" />
        </g>
        <path className={s.cross} d="M97 20L197 120" pathLength={1} />
        <path className={s.cross} data-second d="M197 20L97 120" pathLength={1} />
      </Rule>
    </svg>
  );
};
