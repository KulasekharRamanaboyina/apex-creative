'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import s from './StageFrame.module.css';

export const EASE = [0.76, 0, 0.24, 1] as const;

export interface Tone {
  bg: string;
  fg: string;
}

export const GOLD: Tone = { bg: '#ffc900', fg: '#080908' };
export const INK: Tone = { bg: '#0b0c0b', fg: '#f5f3ef' };
/** The page's own colours: white in the light theme, black in the dark one. Every hero uses this. */
export const PAGE: Tone = { bg: 'var(--ab-paper)', fg: 'var(--ab-ink)' };

export interface RailStep {
  id: string;
  label: string;
  step: number;
}

/** Set while the hero is in view. */
export type HeroState = { playing: boolean; toggle: () => void } | null;

/** The pinned stage of a service story: a colour wash per step, the scenes, and links to each step. */
export const StageFrame: React.FC<{
  /** For screen readers; the scenes themselves are hidden from them. */
  description: string;
  tone: Tone;
  rail: readonly RailStep[];
  step: number;
  hero: HeroState;
  /** Keeps the pause button after the hero, for a stage that goes on playing. */
  player?: HeroState;
  reduceMotion: boolean;
  /** Keeps the hero image crisp where it meets the text column. */
  sharpHero?: boolean;
  /** For a hero image already in the page's colours: no fade behind the step links. */
  plainHero?: boolean;
  style?: React.CSSProperties;
  onPointerMove?: React.PointerEventHandler<HTMLDivElement>;
  onPointerLeave?: React.PointerEventHandler<HTMLDivElement>;
  children: React.ReactNode;
}> = ({ description, tone, rail, step, hero, player = hero, reduceMotion, sharpHero = false, plainHero = false, style, onPointerMove, onPointerLeave, children }) => (
  <div
    className={s.stage}
    style={{ ...style, color: tone.fg }}
    data-build-stage
    onPointerMove={onPointerMove}
    onPointerLeave={onPointerLeave}
  >
    <p className="sr-only">{description}</p>

    {/* Each new stage colour wipes up over the last */}
    <div className={s.backdrop} style={{ backgroundColor: tone.bg }} aria-hidden>
      <AnimatePresence initial={false}>
        <motion.div
          key={tone.bg}
          className={s.wash}
          style={{ backgroundColor: tone.bg }}
          initial={reduceMotion ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 }}
          exit={{ zIndex: 0, opacity: 0.999 }}
          transition={{ duration: 0.9, ease: EASE, zIndex: { duration: 0 } }}
        />
      </AnimatePresence>
    </div>

    {children}
    <div className={s.fade} data-on={hero !== null && !plainHero} data-edge={sharpHero ? 'sharp' : undefined} aria-hidden />

    <div className={s.rail}>
      <nav aria-label="Design steps" className={s.steps}>
        {rail.map((r) => (
          <a key={r.id} href={`#${r.id}`} data-done={!hero && step >= r.step} aria-current={!hero && step === r.step ? 'step' : undefined}>
            {r.label}
          </a>
        ))}
      </nav>
      {player && !reduceMotion && (
        <button
          type="button"
          className={s.toggle}
          style={{ backgroundColor: tone.fg, color: tone.bg }}
          onClick={player.toggle}
          aria-label={player.playing ? 'Pause animation' : 'Play animation'}
        >
          {player.playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </button>
      )}
    </div>
  </div>
);
