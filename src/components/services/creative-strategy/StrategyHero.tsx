'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '../story/StageFrame';
import { fitName } from '../story/Scene';
import { CAMPAIGNS } from './content';
import s from './Strategy.module.css';

/** How long each part is on, in ms: problem, truth, idea. */
const HOLD = [1500, 2300, 4600];

/** A band's words, wiped in over whatever was there before. */
const Words: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <AnimatePresence initial={false} mode="popLayout">
    <motion.div
      key={id}
      className={s.words}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

/**
 * The hero image: a problem, the truth behind it and the idea that answers it.
 * Each part opens up as it's worked out. It starts on a finished idea.
 */
export const StrategyHero: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typed }) => {
  const [tick, setTick] = useState(2);
  const phase = tick % 3;
  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setTick((t) => t + 1), HOLD[phase]);
    return () => window.clearTimeout(timer);
  }, [on, playing, tick, phase]);

  const c = CAMPAIGNS[Math.floor(tick / 3) % CAMPAIGNS.length];
  const name = typed || c.name;

  return (
    <div className={s.hero} data-on={on} data-phase={phase} aria-hidden>
      <div className={s.problem}>
        <span className={s.tag}>The problem</span>
        <div className={s.line}>
          <Words id={c.id}>
            <p>{c.problem}</p>
          </Words>
        </div>
      </div>
      <div className={s.truth}>
        <span className={s.tag}>The truth</span>
        <div className={s.line}>
          <Words id={phase >= 1 ? c.id : 'none'}>{phase >= 1 && <p>{c.truth}</p>}</Words>
        </div>
      </div>
      <div className={s.answer}>
        <div className={s.answerPhoto}>
          <AnimatePresence initial={false}>
            {phase === 2 && (
              <motion.img
                key={c.id}
                src={c.image}
                alt=""
                draggable={false}
                initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                transition={{ duration: 0.8, ease: EASE }}
              />
            )}
          </AnimatePresence>
        </div>
        <span className={s.tag}>The idea</span>
        <div className={s.line}>
          <Words id={phase === 2 ? c.id : 'none'}>
            {phase === 2 && (
              <>
                <p>{c.ideas.brave}</p>
                <b style={{ fontSize: `${fitName(name, 5.4, 0.3)}em` }}>{name}</b>
              </>
            )}
          </Words>
        </div>
      </div>
    </div>
  );
};
