'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '../story/StageFrame';
import { BRANDS, type Brand } from './content';
import { fitName } from '../story/Scene';
import { Mark } from './Mark';
import s from './Brand.module.css';

/** One tile of the wall. When the brand changes, the new one wipes over the old. */
const Tile: React.FC<{ id: string; area: string; delay: number; children: React.ReactNode }> = ({ id, area, delay, children }) => (
  <div className={s.tile} style={{ gridArea: area }}>
    <AnimatePresence initial={false}>
      <motion.div
        key={id}
        className={s.tileFace}
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 }}
        exit={{ zIndex: 0, opacity: 0.999 }}
        transition={{ duration: 0.7, ease: EASE, delay, zIndex: { duration: 0 }, opacity: { duration: delay + 0.8 } }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  </div>
);

const Face: React.FC<{ bg: string; fg: string; className?: string; children?: React.ReactNode }> = ({ bg, fg, className = '', children }) => (
  <div className={`${s.face} ${className}`} style={{ backgroundColor: bg, color: fg }}>
    {children}
  </div>
);

/** The hero image: one finished brand across everything it touches, which turns into the next brand every few seconds. */
export const BrandMosaic: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typed }) => {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setTurn((t) => t + 1), 4200);
    return () => window.clearTimeout(timer);
  }, [on, playing, turn]);

  const brand: Brand = BRANDS[turn % BRANDS.length];
  const name = typed || brand.name;
  const c = brand.colours;
  const mark = <Mark style="symbol" symbol={brand.symbol} name={name} />;
  const at = { id: brand.id };

  return (
    <div className={s.mosaic} data-on={on} aria-hidden>
      <Tile {...at} area="1 / 1 / 4 / 4" delay={0}>
        <Face bg={c.main} fg={c.on} className={s.big}>
          <Mark style="symbol" symbol={brand.symbol} name={name} draw={turn > 0} />
        </Face>
      </Tile>
      <Tile {...at} area="1 / 4 / 4 / 7" delay={0.12}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brand.image} alt="" draggable={false} />
      </Tile>
      <Tile {...at} area="4 / 1 / 5 / 5" delay={0.24}>
        <Face bg={c.paper} fg={c.ink} className={s.nameTile}>
          <b style={{ fontSize: `${fitName(name, 34, 5.4)}em` }}>{name}</b>
        </Face>
      </Tile>
      <Tile {...at} area="4 / 5 / 7 / 7" delay={0.36}>
        <Face bg={c.accent} fg={c.ink} className={s.bagTile}>
          <span className={s.bag} style={{ backgroundColor: c.paper, color: c.onPaper ?? c.main }}>
            {mark}
          </span>
        </Face>
      </Tile>
      <Tile {...at} area="5 / 1 / 7 / 3" delay={0.36}>
        <Face bg={c.ink} fg={c.paper} className={s.pattern}>
          {Array.from({ length: 16 }, (_, i) => (
            <React.Fragment key={i}>{mark}</React.Fragment>
          ))}
        </Face>
      </Tile>
      <Tile {...at} area="5 / 3 / 7 / 5" delay={0.48}>
        <Face bg={c.main} fg={c.on} className={s.ideaTile}>
          <p>{brand.idea}</p>
        </Face>
      </Tile>
    </div>
  );
};
