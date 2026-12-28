'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { ExplainScene } from './ExplainScene';
import { HeroLoop } from './HeroLoop';
import { DetailsScene, IncludedScene, LogoScene, TimingScene, WordsScene } from './MotionScenes';
import { NumbersScene } from './NumbersScene';
import { EASINGS } from './motion';
import { RAIL, SAMPLE_NAME, STEP, type Chart, type Delivery, type Detail, type Ease, type Telling, type Reveal, type Word } from './content';

const toneFor = (step: number): Tone =>
  step === STEP.logo || step === STEP.details ? PAGE : step === STEP.timing || step === STEP.numbers ? INK : GOLD;

export const MotionStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  ease: Ease;
  word: Word;
  reveal: Reveal;
  telling: Telling;
  chart: Chart;
  detail: Detail;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, ease, word, reveal, telling, chart, detail, open, reduceMotion, ready, player }) => {
  const name = typedName || SAMPLE_NAME;
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing });

  return (
    <StageFrame
      description="Animation: a ball, words, a logo, a small story, a hundred dots that turn into charts, and buttons, each showing a different kind of movement."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
      style={EASINGS}
    >
      <HeroLoop on={ready && inHero} playing={playing} name={typedName} />
      <TimingScene {...scene(STEP.timing)} ease={ease} />
      <WordsScene {...scene(STEP.words)} word={word} />
      <LogoScene {...scene(STEP.logo)} name={name} reveal={reveal} />
      <ExplainScene {...scene(STEP.explain)} name={name} telling={telling} />
      <NumbersScene {...scene(STEP.numbers)} chart={chart} reduceMotion={reduceMotion} />
      <DetailsScene {...scene(STEP.details)} detail={detail} />
      <IncludedScene {...scene(STEP.included)} name={name} open={open} />
    </StageFrame>
  );
};
