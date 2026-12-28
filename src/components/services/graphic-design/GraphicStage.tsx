'use client';

import React, { useEffect, useState } from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState } from '../story/StageFrame';
import { Poster, type View } from './Poster';
import { PATHS, countOf, type Kind } from './shapes';
import {
  HERO_PALETTE,
  PLATES,
  RAIL,
  STEP,
  SUBJECTS,
  palette,
  type Format,
  type Order,
  type PaletteId,
  type Plate,
  type Subject,
  type Volume,
} from './content';
import s from './Graphic.module.css';

const KIT: { kind: Kind; one: string; many: string; box: string }[] = [
  { kind: 'circle', one: 'circle', many: 'circles', box: '-100 -100 200 200' },
  { kind: 'half', one: 'half', many: 'halves', box: '-100 -150 200 200' },
  { kind: 'quarter', one: 'quarter', many: 'quarters', box: '-50 -50 200 200' },
  { kind: 'bar', one: 'bar', many: 'bars', box: '-100 -100 200 200' },
];

/** The colours a step uses, unless the visitor picks them there. */
const STEP_PALETTE: Record<number, PaletteId> = { [STEP.shape]: 'white', [STEP.grid]: 'yellow', [STEP.type]: 'black' };

export const GraphicStage: React.FC<{
  step: number;
  /** Empty until the visitor types one. */
  name: string;
  subject: Subject;
  order: Order;
  volume: Volume;
  colour: PaletteId;
  plate: Plate;
  format: Format;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  hero: HeroState;
}> = ({ step, name, subject: picked, order, volume, colour, plate, format, reduceMotion, ready, hero }) => {
  const inHero = hero !== null;
  const playing = ready && hero?.playing === true && !reduceMotion;
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTurn((t) => t + 1), 3400);
    return () => window.clearInterval(timer);
  }, [playing]);

  const subject = inHero ? SUBJECTS[turn % SUBJECTS.length] : picked;
  const printing = !inHero && step === STEP.print;
  const colours = printing
    ? (PLATES.find((p) => p.id === plate) ?? PLATES[2])
    : inHero
      ? HERO_PALETTE[subject.id]
      : palette(STEP_PALETTE[step] ?? colour);

  let view: View = 'poster';
  if (inHero) view = 'hero';
  else if (step === STEP.shape) view = 'solo';
  else if (printing) view = 'print';
  else if (step === STEP.sizes) view = format;

  // The wall is always a different colour from the poster
  const tone = inHero ? PAGE : printing || colours.ground === GOLD.bg ? INK : GOLD;
  const on = (at: number) => !inHero && step === at;

  return (
    <StageFrame
      description="Animation: a poster made of simple shapes, being designed step by step, from a picture to finished print and screen sizes."
      tone={tone}
      rail={RAIL}
      step={step}
      hero={hero}
      reduceMotion={reduceMotion}
      sharpHero
    >
      <div className={s.wall} aria-hidden>
        <i className={s.lines} data-on={on(STEP.grid) && order === 'grid'} />
        {/* The untrimmed sheet the poster is printed on */}
        <div className={s.sheet} data-on={printing}>
          <i className={s.trim} />
          <span className={s.inks}>
            <i data-inked={plate !== 'black'} style={{ '--ink': '#ffc900' } as React.CSSProperties} />
            <i data-inked={plate !== 'yellow'} style={{ '--ink': '#080908' } as React.CSSProperties} />
          </span>
          <span className={s.note}>Cut here</span>
        </div>
        <Poster
          view={view}
          subject={subject}
          name={name || subject.name}
          colours={colours}
          order={on(STEP.grid) ? order : 'grid'}
          volume={on(STEP.type) ? volume : 'speak'}
          showGrid={on(STEP.grid) && order === 'grid'}
          plate={printing ? plate : undefined}
          ready={ready}
        />

        <div className={s.side} data-on={on(STEP.shape)}>
          {KIT.map(({ kind, one, many, box }) => {
            const count = countOf(subject.id, kind);
            return (
              <div key={kind} className={s.part} data-used={count > 0}>
                <svg viewBox={box}>
                  <path d={PATHS[kind]} />
                </svg>
                <b>{count}</b>
                <span>{count === 1 ? one : many}</span>
              </div>
            );
          })}
        </div>

        <div className={s.mix} data-on={on(STEP.colour)}>
          {[colours.ground, colours.main, colours.second].map((c, i) => (
            <i key={i} style={{ backgroundColor: c }} />
          ))}
        </div>
      </div>
    </StageFrame>
  );
};
