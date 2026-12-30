'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { vars } from '../story/AppKit';
import { AdsHero } from './AdsHero';
import { BudgetScene, BuyersScene, IncludedScene, PlacesScene, RemindersScene, ResultsScene, TestScene } from './AdsScenes';
import { RAIL, SAMPLE_NAME, STEP, type Ad, type Crowd, type Day, type Delivery, type Place, type Report } from './content';

const toneFor = (step: number): Tone => (step === STEP.ads || step === STEP.budget || step === STEP.results ? GOLD : INK);

export const AdsStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  crowd: Crowd;
  place: Place;
  guess: Ad | null;
  /** How much of the budget the best ad gets. */
  best: number;
  day: Day;
  report: Report;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, crowd, place, guess, best, day, report, open, reduceMotion, ready, player }) => {
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing, name: typedName || SAMPLE_NAME });

  return (
    <StageFrame
      description="A sample ad campaign for a small shoe shop, with made-up numbers. It goes through finding buyers, making ads, testing them, sharing out the budget, reminding people and the results."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
      style={vars({ '--rail-size': 'clamp(0.6875rem, 3vw, 0.9375rem)' })}
    >
      <AdsHero on={ready && inHero} playing={playing} name={typedName} />
      <BuyersScene {...scene(STEP.buyers)} crowd={crowd} />
      <PlacesScene {...scene(STEP.ads)} place={place} />
      <TestScene {...scene(STEP.test)} guess={guess} />
      <BudgetScene {...scene(STEP.budget)} best={best} />
      <RemindersScene {...scene(STEP.reminders)} day={day} />
      <ResultsScene {...scene(STEP.results)} report={report} />
      <IncludedScene {...scene(STEP.included)} open={open} />
    </StageFrame>
  );
};
