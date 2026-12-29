'use client';

import React from 'react';
import { Scene } from '../story/Scene';
import {
  FREE_FROM,
  LEGS,
  LOADS,
  PAYS,
  PRICES,
  TINTS,
  type Aisle,
  type Delivery,
  type Kind,
  type Leg,
  type Load,
  type Pay,
  type Stock,
  type Tint,
} from './content';
import { BagPanel, Brand, Button, Product, Receipt, Tick, vars, widthOf } from './Pieces';
import s from './Shop.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
  name: string;
}

/** A new `play` starts the scene over. */
const Board: React.FC<Omit<SceneProps, 'name'> & { play: string; children: React.ReactNode }> = ({ on, playing, play, children }) => (
  <Scene on={on} className={s.scene}>
    <div>
      <svg key={`${on}-${play}`} viewBox="0 0 600 440" className={s.board} data-playing={playing}>
        {children}
      </svg>
    </div>
  </Scene>
);

/* ---- Browse: the shelves rearrange around what they're after ---- */

const SHELF: { kind: Kind; tint: Tint }[] = [
  { kind: 'tee', tint: 'white' },
  { kind: 'mug', tint: 'gold' },
  { kind: 'tote', tint: 'ink' },
  { kind: 'cap', tint: 'white' },
  { kind: 'cap', tint: 'gold' },
  { kind: 'tote', tint: 'white' },
  { kind: 'tee', tint: 'gold' },
  { kind: 'mug', tint: 'ink' },
  { kind: 'mug', tint: 'white' },
  { kind: 'cap', tint: 'ink' },
  { kind: 'tote', tint: 'gold' },
  { kind: 'tee', tint: 'ink' },
];
/** How tall each product stands in a tile 100 tall. */
const FIT: Record<Kind, number> = { tee: 88, tote: 92, cap: 58, mug: 78 };
const SEARCHES: Record<Aisle, string> = { all: 'Search', tee: 'tee', tote: 'tote', cap: 'cap', mug: 'mug' };

export const BrowseScene: React.FC<SceneProps & { aisle: Aisle }> = ({ name, aisle, ...scene }) => (
  <Board {...scene} play="">
    <rect width="600" height="440" fill="#ffffff" />
    <Brand x={24} y={51} width={250} size={27} name={name} />
    <rect x="330" y="20" width="246" height="46" rx="23" fill="#e4e1d9" />
    <circle cx="354" cy="42" r="7.5" className={s.lens} />
    <path d="M360 48l6 6" className={s.lens} />
    <text key={aisle} x="378" y="49.500" fontSize="19" className={aisle === 'all' ? s.plain : s.typing}>
      {SEARCHES[aisle]}
    </text>
    {SHELF.map(({ kind, tint }, i) => {
      const place = SHELF.slice(0, i).filter((p) => p.kind === kind).length;
      const found = aisle === kind;
      const at =
        aisle === 'all'
          ? `translate(${24 + (i % 4) * 140}px, ${84 + Math.floor(i / 4) * 114}px)`
          : found
            ? `translate(${24 + place * 188}px, 100px) scale(1.333, 1.333)`
            : `translate(${24 + (i % 4) * 140 + 66}px, ${84 + Math.floor(i / 4) * 114 + 50}px) scale(0)`;
      return (
        <g key={i} className={s.tile} style={{ transform: at, opacity: aisle === 'all' || found ? 1 : 0 }}>
          <rect width="132" height={found ? 160 : 104} fill="#e4e1d9" className={s.tileBack} />
          <Product kind={kind} tint={tint} x={66} y={(found ? 72 : 52) - FIT[kind] / 2} h={FIT[kind]} name={name} />
          {found && (
            <text x="66" y="146" textAnchor="middle" fontSize="18" className={s.price}>
              ${PRICES[kind]}
            </text>
          )}
        </g>
      );
    })}
    {aisle !== 'all' && (
      <text key={`found-${aisle}`} x="24" y="372" fontSize="30" className={`${s.head} ${s.late}`}>
        3 found. That was quick.
      </text>
    )}
  </Board>
);

/* ---- Choose: the product page ---- */

const SWATCH: Record<Tint, string> = { white: '#ffffff', gold: '#ffc900', ink: '#080908' };

/** 600 by 440. */
const ProductPage: React.FC<{ name: string; tint: Tint }> = ({ name, tint }) => (
  <>
    <rect width="600" height="440" fill="#ffffff" />
    <rect width="358" height="440" fill="#e4e1d9" />
    <g key={tint} className={s.swap}>
      <Product kind="tee" tint={tint} x={179} y={62} h={316} name={name} />
    </g>
    <text x="384" y="76" fontSize="38" className={s.head}>
      The tee
    </text>
    <text x="384" y="112" fontSize="25" className={s.plain}>
      ${PRICES.tee}
    </text>
    <text x="384" y="166" fontSize="16" className={s.plain}>
      {TINTS.find((t) => t.id === tint)?.label}
    </text>
    {TINTS.map(({ id }, i) => (
      <g key={id}>
        <circle cx={406 + i * 62} cy="203" r="19" fill={SWATCH[id]} stroke="#080908" strokeWidth={id === 'white' ? 1.5 : 0} />
        {id === tint && <circle cx={406 + i * 62} cy="203" r="25" fill="none" stroke="#080908" strokeWidth="3" className={s.ring} />}
      </g>
    ))}
    {['S', 'M', 'L', 'XL'].map((size, i) => (
      <g key={size}>
        <rect x={384 + i * 49} y="256" width="42" height="42" fill={size === 'M' ? '#080908' : '#e4e1d9'} />
        <text x={405 + i * 49} y="284" textAnchor="middle" fontSize="19" fill={size === 'M' ? '#ffffff' : '#080908'} className={s.head}>
          {size}
        </text>
      </g>
    ))}
    <Button x={384} y={336} w={192} h={58} label="Add to bag" />
  </>
);

export const ChooseScene: React.FC<SceneProps & { tint: Tint }> = ({ name, tint, ...scene }) => (
  <Board {...scene} play="">
    <ProductPage name={name} tint={tint} />
  </Board>
);

/* ---- Bag: slides over the shop, so they never leave it ---- */

export const BagScene: React.FC<SceneProps & { tint: Tint; load: Load }> = ({ name, tint, load, ...scene }) => (
  <Board {...scene} play="">
    <svg width="600" height="440" viewBox="0 0 600 440">
      <ProductPage name={name} tint={tint} />
      <rect width="600" height="440" fill="#080908" opacity="0.45" />
      <g transform="translate(300 0)">
        <g className={s.drawer}>
          <BagPanel tint={tint} name={name} freeFrom={FREE_FROM} kinds={LOADS.find((l) => l.id === load)!.kinds} />
        </g>
      </g>
    </svg>
  </Board>
);

/* ---- Pay: their way, then the receipt prints ---- */

const PAID_FOR: Kind[] = ['tee', 'mug'];
const TOTAL = PAID_FOR.reduce((sum, kind) => sum + PRICES[kind], 0);

export const PayScene: React.FC<SceneProps & { pay: Pay }> = ({ name, pay, ...scene }) => (
  <Board {...scene} play={pay}>
    {pay === 'phone' && (
      <g className={s.arrive}>
        <rect x="50" y="20" width="200" height="400" rx="26" fill="#080908" />
        <rect x="62" y="48" width="176" height="344" fill="#ffffff" />
        <Brand x={150} y={92} width={150} size={20} name={name} anchor="middle" />
        <text x="150" y="146" textAnchor="middle" fontSize="48" className={s.head}>
          ${TOTAL}
        </text>
        <Tick x={150} y={236} r={48} className={s.stamp} />
        <text x="150" y="334" textAnchor="middle" fontSize="28" className={`${s.head} ${s.late}`}>
          Done.
        </text>
      </g>
    )}
    {pay === 'card' && (
      <>
        <rect x="24" y="230" width="252" height="150" fill="#ffffff" />
        <text x="46" y="350" fontSize="38" className={s.head}>
          ${TOTAL}
        </text>
        <Tick x={236} y={336} r={22} className={s.stamp} />
        <rect x="44" y="246" width="212" height="12" fill="#080908" />
        <svg x="0" y="0" width="300" height="253" viewBox="0 0 300 253">
          <g className={s.card}>
            <rect x="60" y="112" width="180" height="250" rx="16" fill="#080908" />
            <rect x="82" y="136" width="42" height="32" fill="#ffc900" />
            <Brand x={82} y={214} width={136} size={20} name={name} fill="#ffffff" />
          </g>
        </svg>
      </>
    )}
    {pay === 'later' &&
      ['Today', 'Next month', 'The month after'].map((when, i) => (
        <g key={when} className={s.dealt} style={vars({ '--delay': `${0.1 + i * 0.35}s` })}>
          <rect x="16" y={50 + i * 118} width="264" height="104" fill={i ? '#ffffff' : '#080908'} />
          <text x="38" y={114 + i * 118} fontSize="40" fill={i ? '#080908' : '#ffffff'} className={s.head}>
            ${TOTAL / 3}
          </text>
          <text x="262" y={136 + i * 118} fontSize="17" textAnchor="end" fill={i ? '#080908' : '#ffffff'} className={s.plain}>
            {when}
          </text>
          {i === 0 && <Tick x={242} y={84} r={18} className={s.stamp} />}
        </g>
      ))}
    {/* The till */}
    <svg x="300" y="46" width="300" height="394" viewBox="0 0 300 394">
      <g transform="translate(35 0)">
        <g className={s.printing}>
          <Receipt kinds={PAID_FOR} name={name} paid={PAYS.find((p) => p.id === pay)!.receipt} />
        </g>
      </g>
    </svg>
    <rect x="310" y="24" width="280" height="26" rx="13" fill="#080908" />
  </Board>
);

/* ---- Stock: the shop knows what's on the rail ---- */

const LEFT: Record<Stock, number> = { plenty: 5, last: 1, out: 0 };
const SAYS: Record<Stock, { line: string; action: string; note: string }> = {
  plenty: { line: 'In stock', action: 'Add to bag', note: 'Your side: all good' },
  last: { line: 'Only 1 left', action: 'Add to bag', note: 'Your side: time to order more' },
  out: { line: 'Back soon', action: 'Tell me when', note: 'Your side: 12 people waiting' },
};

export const StockScene: React.FC<SceneProps & { tint: Tint; stock: Stock }> = ({ name, tint, stock, ...scene }) => (
  <Board {...scene} play="">
    <rect width="600" height="216" fill="#e4e1d9" />
    <rect y="22" width="600" height="10" fill="#080908" />
    {Array.from({ length: 5 }, (_, i) => {
      const x = 68 + i * 116;
      return (
        <g key={i}>
          <path d={`M${x - 8} 18a8 8 0 1 1 11 8q-3 2 -3 12L${x - 42} 66H${x + 42}L${x} 38`} className={s.hanger} />
          <g className={s.hung} data-gone={i >= LEFT[stock]} style={vars({ '--wait': `${(4 - i) * 0.1}s` })}>
            <Product kind="tee" tint={tint} x={x} y={50} h={122} name={name} />
          </g>
        </g>
      );
    })}
    <rect y="216" width="600" height="152" fill="#ffffff" />
    <g key={stock}>
      <text x="32" y="284" fontSize="50" className={`${s.head} ${s.swap}`}>
        {SAYS[stock].line}
      </text>
      <text x="33" y="328" fontSize="23" className={s.plain}>
        The tee, ${PRICES.tee}
      </text>
      <Button x={366} y={260} w={206} h={64} label={SAYS[stock].action} />
      <g className={s.note}>
        <rect y="368" width="600" height="60" fill="#ffc900" />
        <text x="32" y="407" fontSize="26" className={s.head}>
          {SAYS[stock].note}
        </text>
      </g>
    </g>
  </Board>
);

/* ---- Send: packed, moving, home ---- */

const Box: React.FC<{ x: number; y: number; w: number; name: string }> = ({ x, y, w, name }) => {
  const h = w * 0.68;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill="#080908" />
      <rect x={w * 0.42} width={w * 0.16} height={h} fill="#ffffff" />
      <rect x={w * 0.14} y={h * 0.34} width={w * 0.72} height={h * 0.36} fill="#ffc900" />
      <Brand x={w / 2} y={h * 0.57} width={w * 0.6} size={w * 0.11} name={name} anchor="middle" />
    </g>
  );
};

export const SendScene: React.FC<SceneProps & { tint: Tint; leg: Leg }> = ({ name, tint, leg, ...scene }) => {
  const at = LEGS.findIndex((l) => l.id === leg);
  return (
    <Board {...scene} play="">
      {leg === 'packed' && (
        <g key="packed">
          <circle cx="300" cy="128" r="128" fill="#ffffff" />
          <g className={s.drop}>
            <Product kind="tee" tint={tint} x={300} y={14} h={150} name={name} />
          </g>
          <Box x={180} y={140} w={240} name={name} />
        </g>
      )}
      {leg === 'moving' && (
        <g key="moving">
          <path d="M-60 306H660" className={s.road} />
          <g className={s.van}>
            <path d="M96 92H378V272H96Z" fill="#080908" />
            <path d="M386 146H458L512 206V272H386Z" fill="#080908" />
            <path d="M406 164H450L484 204H406Z" fill="#ffffff" />
            <Brand x={237} y={196} width={246} size={44} name={name} anchor="middle" fill="#ffffff" />
            {[172, 440].map((x) => (
              <g key={x}>
                <circle cx={x} cy="274" r="34" fill="#080908" stroke="#ffc900" strokeWidth="6" />
                <circle cx={x} cy="274" r="12" fill="#ffffff" />
              </g>
            ))}
          </g>
        </g>
      )}
      {leg === 'home' && (
        <g key="home">
          <g className={s.arrive}>
            <rect x="96" y="6" width="190" height="298" fill="#ffffff" />
            <rect x="122" y="34" width="138" height="96" fill="#080908" />
            <circle cx="260" cy="176" r="9" fill="#080908" />
            <rect x="60" y="304" width="480" height="10" fill="#080908" />
          </g>
          <g className={s.drop}>
            <Box x={320} y={175} w={190} name={name} />
          </g>
          <g className={s.bubble}>
            <path d="M414 160l-8 -26h-88v-74h206v74h-90z" fill="#080908" />
            <text x="421" y="107" textAnchor="middle" fontSize="28" fill="#ffffff" className={s.head}>
              It’s here!
            </text>
          </g>
        </g>
      )}
      {/* Where it is */}
      <rect x="100" y="364" width="400" height="8" fill="#ffffff" />
      <rect x="100" y="364" width="400" height="8" fill="#080908" className={s.fill} style={{ transform: `scaleX(${at / 2})` }} />
      {LEGS.map(({ id, label }, i) => (
        <g key={id}>
          <circle cx={100 + i * 200} cy="368" r="16" fill={i <= at ? '#080908' : '#ffffff'} className={s.dot} />
          {i <= at && <path d={`M${93 + i * 200} 368l5 5 9 -10`} fill="none" stroke="#ffffff" strokeWidth="4" />}
          <text x={100 + i * 200} y="418" textAnchor="middle" fontSize="23" className={s.head}>
            {label}
          </text>
        </g>
      ))}
    </Board>
  );
};

/* ---- What you get ---- */

/** A small shop front page, `w` by `h`, with `items` in rows of `cols`. */
const ShopPage: React.FC<{ name: string; w: number; h: number; cols: number; top: number; items: { kind: Kind; tint: Tint }[] }> = ({ name, w, h, cols, top, items }) => {
  const gap = 10;
  const tile = (w - 32 - gap * (cols - 1)) / cols;
  const rows = Math.ceil(items.length / cols);
  const tall = (h - top - 16 - gap * (rows - 1)) / rows;
  return (
    <>
      <rect width={w} height={h} fill="#ffffff" />
      <Brand x={16} y={36} width={w - 32} size={24} name={name} />
      {items.map(({ kind, tint }, i) => {
        const size = Math.min(tall * (FIT[kind] / 100), (tile * 0.84) / widthOf(kind, 1));
        return (
          <g key={i} transform={`translate(${16 + (i % cols) * (tile + gap)} ${top + Math.floor(i / cols) * (tall + gap)})`}>
            <rect width={tile} height={tall} fill="#e4e1d9" />
            <Product kind={kind} tint={tint} x={tile / 2} y={(tall - size) / 2} h={size} name={name} />
          </g>
        );
      })}
    </>
  );
};

const SOLD: { kind: Kind; tint: Tint; bar: number; h: number }[] = [
  { kind: 'tee', tint: 'white', bar: 230, h: 110 },
  { kind: 'tote', tint: 'gold', bar: 168, h: 118 },
  { kind: 'mug', tint: 'white', bar: 108, h: 92 },
  { kind: 'cap', tint: 'gold', bar: 48, h: 76 },
];

export const IncludedScene: React.FC<SceneProps & { tint: Tint; open: Delivery }> = ({ name, tint, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'shop' && (
      <>
        <g className={s.arrive}>
          <g transform="translate(0 30)">
            <ShopPage name={name} w={480} h={350} cols={4} top={56} items={SHELF.slice(0, 8)} />
          </g>
        </g>
        <g className={s.late}>
          <rect x="412" y="90" width="188" height="350" rx="24" fill="#ffc900" />
          <g transform="translate(424 116)">
            <ShopPage name={name} w={164} h={298} cols={1} top={54} items={[SHELF[6], SHELF[8]]} />
          </g>
        </g>
      </>
    )}
    {open === 'product' && (
      <g className={s.arrive}>
        <ProductPage name={name} tint={tint} />
      </g>
    )}
    {open === 'checkout' && (
      <>
        <g className={s.arrive}>
          <BagPanel tint={tint} name={name} freeFrom={FREE_FROM} kinds={PAID_FOR} />
        </g>
        <svg x="330" y="40" width="270" height="400" viewBox="0 0 270 400">
          <g transform="translate(20 0)">
            <g className={s.printing}>
              <Receipt kinds={PAID_FOR} name={name} paid="Card" />
            </g>
          </g>
        </svg>
        <rect x="330" y="20" width="270" height="24" rx="12" fill="#f5f3ef" />
      </>
    )}
    {open === 'numbers' &&
      SOLD.map(({ kind, tint: colour, bar, h }, i) => (
        <g key={kind} className={s.grow} style={vars({ '--rise': `${bar}px`, '--delay': `${i * 0.12}s` })}>
          <rect x={6 + i * 150} y={410 - bar} width="138" height={bar + 30} fill={i ? '#f5f3ef' : '#ffc900'} />
          <Product kind={kind} tint={colour} x={75 + i * 150} y={410 - bar - h} h={h} name={name} />
          {i === 0 && (
            <text x="75" y="226" textAnchor="middle" fontSize="21" className={s.head}>
              Best seller
            </text>
          )}
        </g>
      ))}
  </Board>
);
