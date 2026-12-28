'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { HeroCut } from './HeroCut';
import { IncludedScene } from './IncludedScene';
import { Suite } from './Suite';
import { RAIL, STEP, type Caption, type Delivery, type Film, type Grade, type Mix, type Pace, type Shape } from './content';

const toneFor = (step: number): Tone =>
  step === STEP.colour ? PAGE : step === STEP.pace || step === STEP.captions || step === STEP.included ? GOLD : INK;

export const VideoStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  film: Film;
  pace: Pace;
  mix: Mix;
  grade: Grade;
  caption: Caption;
  shape: Shape;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, film, open, reduceMotion, ready, player, ...edit }) => {
  const name = typedName || film.name;
  const playing = player.playing && !reduceMotion;
  const inSuite = !inHero && step < STEP.included;

  return (
    <StageFrame
      description="Animation: a short film being edited on a timeline. The best takes are picked, cut to a pace, mixed, coloured, captioned and resized."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={inSuite ? player : undefined}
      reduceMotion={reduceMotion}
      plainHero
    >
      <HeroCut on={ready && inHero} playing={playing} name={typedName} />
      <Suite on={inSuite} step={step} playing={playing} film={film} name={name} {...edit} />
      <IncludedScene on={!inHero && step === STEP.included} film={film} name={name} open={open} />
    </StageFrame>
  );
};
