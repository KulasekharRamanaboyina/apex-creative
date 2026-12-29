'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { PhotoHero } from './PhotoHero';
import { BackdropScene, DetailScene, IncludedScene, LightScene, RangeScene, RetouchScene, UsesScene } from './PhotoScenes';
import {
  RAIL,
  SAMPLE_NAME,
  STEP,
  type Backdrop,
  type Delivery,
  type Light,
  type Range,
  type Retouch,
  type Spot,
  type Use,
} from './content';

const WHITE: Tone = { bg: '#ffffff', fg: '#080908' };
const SETS: Record<Backdrop, Tone> = { bold: GOLD, clean: WHITE, dramatic: INK };

const toneFor = (step: number, backdrop: Backdrop): Tone => {
  if (step === STEP.backdrop) return SETS[backdrop];
  if (step === STEP.retouch) return PAGE;
  return step === STEP.range || step === STEP.included ? GOLD : INK;
};

export const PhotoStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  light: Light;
  backdrop: Backdrop;
  spot: Spot;
  retouch: Retouch;
  /** Shows before and after side by side, for a stage that doesn't move. */
  half: boolean;
  range: Range;
  use: Use;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, light, backdrop, spot, retouch, half, range, use, open, reduceMotion, ready, player }) => {
  const name = typedName || SAMPLE_NAME;
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing });

  return (
    <StageFrame
      description="A sample photo shoot: a pair of black headphones, lit, placed on different backdrops, seen up close, cleaned up and used in a shop, a social post and a billboard."
      tone={inHero ? PAGE : toneFor(step, backdrop)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
    >
      <PhotoHero on={ready && inHero} playing={playing} name={typedName} />
      <LightScene {...scene(STEP.light)} light={light} />
      <BackdropScene {...scene(STEP.backdrop)} backdrop={backdrop} />
      <DetailScene {...scene(STEP.detail)} spot={spot} />
      <RetouchScene {...scene(STEP.retouch)} retouch={retouch} half={half} />
      <RangeScene {...scene(STEP.range)} range={range} />
      <UsesScene {...scene(STEP.uses)} name={name} use={use} />
      <IncludedScene {...scene(STEP.included)} name={name} open={open} />
    </StageFrame>
  );
};
