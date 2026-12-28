'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { DraftScene, HeadlineScene, IncludedScene, LastScene, QuestionScene, ReuseScene, RhythmScene } from './ContentScenes';
import { FrontPage } from './FrontPage';
import { RAIL, STEP, type Age, type Angle, type Cut, type Delivery, type Edit, type Pace, type Topic } from './content';

/** Mostly paper, so the page and the text beside it read as one sheet. */
const PAPER: Tone = { bg: '#f5f3ef', fg: '#080908' };
const toneFor = (step: number) =>
  step === STEP.headline || step === STEP.rhythm ? INK : step === STEP.draft || step === STEP.last ? GOLD : PAPER;

export const ContentStage: React.FC<{
  step: number;
  /** Empty until the visitor types one. */
  name: string;
  topic: Topic;
  angle: Angle;
  edit: Edit;
  cut: Cut;
  pace: Pace;
  age: Age;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  hero: HeroState;
}> = ({ step, name: typedName, topic, angle, edit, cut, pace, age, open, reduceMotion, ready, hero }) => {
  const scene = (s: number) => ({ on: hero === null && step === s, topic, name: typedName || topic.name });

  return (
    <StageFrame
      description="Animation: a customer's question becoming an article, then being edited, cut into smaller pieces and planned over a month."
      tone={hero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={hero}
      reduceMotion={reduceMotion}
      plainHero
    >
      <FrontPage on={ready && hero !== null} playing={hero?.playing === true && !reduceMotion} name={typedName} />
      <QuestionScene {...scene(STEP.question)} />
      <HeadlineScene {...scene(STEP.headline)} angle={angle} />
      <DraftScene {...scene(STEP.draft)} edit={edit} />
      <ReuseScene {...scene(STEP.reuse)} cut={cut} />
      <RhythmScene {...scene(STEP.rhythm)} pace={pace} />
      <LastScene {...scene(STEP.last)} age={age} />
      <IncludedScene {...scene(STEP.included)} open={open} />
    </StageFrame>
  );
};
