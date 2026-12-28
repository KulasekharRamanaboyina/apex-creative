'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState } from '../story/StageFrame';
import { StrategyHero } from './StrategyHero';
import { AudienceScene, BriefScene, GapScene, IdeaScene, MessageScene, PlanScene } from './StrategyScenes';
import {
  RAIL,
  STEP,
  type Attention,
  type Axis,
  type Campaign,
  type GoalId,
  type Nerve,
  type Output,
} from './content';

/** Black and yellow take turns, so each step starts with a change of colour. */
const toneFor = (step: number) =>
  step === STEP.audience || step === STEP.idea || step === STEP.plan ? INK : GOLD;

export const StrategyStage: React.FC<{
  step: number;
  /** Empty until the visitor types one. */
  name: string;
  campaign: Campaign;
  axis: Axis;
  nerve: Nerve;
  attention: Attention;
  goal: GoalId;
  output: Output;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  hero: HeroState;
}> = ({ step, name: typedName, campaign, axis, nerve, attention, goal, output, reduceMotion, ready, hero }) => {
  const scene = (s: number) => ({ on: hero === null && step === s, campaign, name: typedName || campaign.name });

  return (
    <StageFrame
      description="Animation: a sample campaign being planned step by step, from the people it is for to a finished brief."
      tone={hero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={hero}
      reduceMotion={reduceMotion}
      sharpHero
    >
      <StrategyHero on={ready && hero !== null} playing={hero?.playing === true && !reduceMotion} name={typedName} />
      <AudienceScene {...scene(STEP.audience)} />
      <GapScene {...scene(STEP.gap)} axis={axis} />
      <IdeaScene {...scene(STEP.idea)} nerve={nerve} />
      <MessageScene {...scene(STEP.message)} attention={attention} />
      <PlanScene {...scene(STEP.plan)} goal={goal} />
      <BriefScene {...scene(STEP.brief)} output={output} />
    </StageFrame>
  );
};
