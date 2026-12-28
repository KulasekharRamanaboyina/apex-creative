'use client';

import React from 'react';
import { Scene } from '../story/Scene';
import { SHOW_MS, type Telling } from './content';
import { useBeat } from './motion';
import s from './Explain.module.css';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** Font size that fits `text` on one line of `width`, in the drawing's units. */
const fit = (text: string, width: number, max: number) => Math.min(max, width / (Array.from(text).length * 0.68));

/* ---- Telling: the same story as the film, as a wall of text ---- */

const Paragraph: React.FC<{ name: string; className?: string }> = ({ name, className = '' }) => (
  <p className={`${s.text} ${className}`}>
    To place an order with {name}, first open the website on your phone and find the product you would like. Next, select the
    button marked Order. Our team will then be told about your order. They will find the product, place it in a box, close the
    box and add a label. The box is then loaded into a van, which will drive to you. When the driver
    arrives, your parcel will be left at the door.
  </p>
);

const Sleeper = () => (
  <svg viewBox="0 0 240 150" className={s.sleeper}>
    <g className={s.breathe}>
      <circle cx="96" cy="86" r="64" className={s.white} />
      <path className={s.line} d="M62 80q11 9 22 0M108 80q11 9 22 0" />
      <ellipse cx="97" cy="112" rx="9" ry="11" className={s.ink} />
    </g>
    {[0, 1, 2].map((i) => (
      <text key={i} className={s.zed} x={166 + i * 22} y={66 - i * 20} style={{ ...at(i), fontSize: 26 + i * 9 }}>
        z
      </text>
    ))}
  </svg>
);

/* ---- Showing: one long street, and a camera that follows the order along it.
        Everything rests where the film ends; times are percentages in the stylesheet. ---- */

const GROUND = 400;

const Phone = ({ name }: { name: string }) => (
  <>
    <g className={s.fan}>
      <circle cx="140" cy="330" r="70" className={s.white} />
      <ellipse cx="136" cy="318" rx="8" ry="13" className={s.ink} />
      <ellipse cx="176" cy="318" rx="8" ry="13" className={s.ink} />
      <path className={s.line} d="M140 348q16 14 32 0" />
    </g>
    <rect x="290" y="108" width="196" height={GROUND - 108} rx="22" className={s.ink} />
    <rect x="302" y="121" width="172" height={GROUND - 121} rx="12" className={s.white} />
    <text x="388" y="148" textAnchor="middle" className={s.name} style={{ fontSize: fit(name, 156, 19) }}>
      {name}
    </text>
    <rect x="318" y="162" width="140" height="106" className={s.gold} />
    <rect x="318" y="288" width="140" height="50" rx="25" className={s.ink} />
    <text x="388" y="321" textAnchor="middle" className={s.nameLight} style={{ fontSize: 21 }}>
      Order
    </text>
    <g className={s.bought}>
      <rect x="318" y="288" width="140" height="50" rx="25" className={s.gold} />
      <path className={s.tick} d="M374 313l10 10 19-21" />
    </g>
    <circle className={s.tapRing} cx="430" cy="314" r="32" />
  </>
);

const Pointer = () => <path className={s.pointer} d="M430 310v66l16-15 12 27 16-7-12-27h23z" />;

const Box = ({ name }: { name: string }) => (
  <g className={s.box}>
    <rect x="904" y="276" width="192" height={GROUND - 276} className={s.card} />
    <text x="1000" y="352" textAnchor="middle" className={`${s.name} ${s.stamp}`} style={{ fontSize: fit(name, 168, 30) }}>
      {name}
    </text>
    <g className={s.lid}>
      <rect x="894" y="248" width="212" height="30" className={s.card} />
      <rect x="984" y="248" width="32" height="30" className={s.ink} />
    </g>
  </g>
);

const Wheel = ({ x }: { x: number }) => (
  <g className={s.wheel}>
    <circle cx={x} cy="372" r="28" className={s.ink} />
    <circle cx={x} cy="372" r="13" className={s.white} />
    <rect x={x - 3} y="359" width="6" height="26" className={s.ink} />
  </g>
);

/* Drawn where it stops, by the house; it starts 1200 to the left */
const Van = ({ name }: { name: string }) => (
  <g className={s.van}>
    <g className={s.rumble}>
      <path d="M2690 200h232v172h-232z" className={s.ink} />
      <path d="M2928 238h52l46 52v82h-98z" className={s.ink} />
      <path d="M2942 252h32l33 38h-65z" className={s.gold} />
      <text x="2806" y="297" textAnchor="middle" className={s.nameLight} style={{ fontSize: fit(name, 208, 34) }}>
        {name}
      </text>
    </g>
    <Wheel x={2752} />
    <Wheel x={2970} />
  </g>
);

const Tree = ({ x, r }: { x: number; r: number }) => (
  <>
    <rect x={x - 5} y={GROUND - r * 2.6} width="10" height={r * 2.6} className={s.ink} />
    <circle cx={x} cy={GROUND - r * 2.8} r={r} className={s.ink} />
  </>
);

const Home = () => (
  <>
    <path d="M3084 400V236l104-88 104 88v164z" className={s.ink} />
    <path d="M3062 252l126-107 126 107" className={s.roof} />
    <path d="M3140 400V262h96v138z" className={s.gold} />
    <g className={s.parcel}>
      <rect x="3040" y="340" width="70" height="60" className={s.card} />
      <rect x="3069" y="340" width="12" height="60" className={s.ink} />
    </g>
    {Array.from({ length: 10 }, (_, i) => {
      const angle = Math.PI * (1.05 + i * 0.1);
      return (
        <circle
          key={i}
          className={s.cheer}
          cx="3188"
          cy="320"
          r={6 + (i % 3) * 3}
          data-ink={i % 2 === 0}
          style={{ '--x': `${Math.round(Math.cos(angle) * 170)}px`, '--y': `${Math.round(Math.sin(angle) * 190)}px` } as React.CSSProperties}
        />
      );
    })}
    <g className={s.arrive}>
      <g className={s.joy}>
        <circle cx="3188" cy="346" r="54" className={s.white} />
        <ellipse cx="3171" cy="336" rx="7" ry="13" className={s.ink} />
        <ellipse cx="3205" cy="336" rx="7" ry="13" className={s.ink} />
        <path className={s.ink} d="M3167 356h42a21 21 0 0 1-42 0z" />
      </g>
    </g>
  </>
);

const TOWN = [120, 170, 96, 200, 140, 180, 110, 210, 150, 90, 190, 130, 170, 120, 200, 150, 100, 180];

const Film: React.FC<{ name: string }> = ({ name }) => (
  <>
    <div className={s.captions}>
      {['You tap.', 'We pack.', 'Off it goes.', 'It’s there!'].map((text, i) => (
        <p key={text} className={s.caption} data-n={i}>
          {text}
        </p>
      ))}
    </div>
    <svg viewBox="0 0 600 440" className={s.film}>
      {/* Further away, so it passes more slowly */}
      <g className={s.far}>
        {TOWN.map((h, i) => (
          <rect key={i} x={-140 + i * 118} y={GROUND - h} width={i % 3 ? 84 : 104} height={h} className={s.house} />
        ))}
      </g>
      <g className={s.camera}>
        <rect x="-600" y={GROUND} width="4800" height="10" className={s.ink} />
        <Phone name={name} />
        {[
          [620, 34],
          [780, 26],
          [1230, 36],
          [1330, 24],
          [2010, 38],
          [2150, 26],
          [2330, 34],
          [2520, 42],
        ].map(([x, r]) => (
          <Tree key={x} x={x} r={r} />
        ))}
        <g className={s.ballX}>
          <circle className={`${s.ink} ${s.ballY}`} cx="388" cy="215" r="36" />
        </g>
        <Pointer />
        <Box name={name} />
        <Home />
        <Van name={name} />
      </g>
    </svg>
    <Paragraph name={name} className={s.falls} />
  </>
);

export const ExplainScene: React.FC<{ on: boolean; playing: boolean; name: string; telling: Telling }> = ({ on, playing, name, telling }) => {
  const beat = useBeat(on && playing && telling === 'show', SHOW_MS, telling);
  return (
    <Scene on={on} className={s.scene}>
      <div key={`${on}-${telling}-${beat}`} className={s.stage} data-playing={playing}>
        {telling === 'tell' ? (
          <>
            <Paragraph name={name} className={s.arrives} />
            <Sleeper />
          </>
        ) : (
          <Film name={name} />
        )}
      </div>
    </Scene>
  );
};
