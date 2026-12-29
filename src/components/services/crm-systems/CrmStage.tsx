'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { CrmHero } from './CrmHero';
import { CatchScene, IncludedScene, KnowScene, MoveScene, NudgeScene, SeeScene, SwitchScene } from './CrmScenes';
import { RAIL, SAMPLE_NAME, STEP, type Delivery, type Mess, type Moment, type Side, type Source, type Stage, type View } from './content';

const toneFor = (step: number): Tone => (step === STEP.know || step === STEP.nudge || step === STEP.see ? GOLD : INK);

export const CrmStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  source: Source;
  side: Side;
  stage: Stage;
  /** A click on one of the board's columns. */
  onStage: (stage: Stage) => void;
  moment: Moment;
  mess: Mess;
  view: View;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, source, side, stage, onStage, moment, mess, view, open, reduceMotion, ready, player }) => {
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing, name: typedName || SAMPLE_NAME });

  return (
    <StageFrame
      description="A sample CRM for a company that paints front doors. Each step follows one customer, Maya, from the first message to a finished door."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
    >
      <CrmHero on={ready && inHero} playing={playing} name={typedName} />
      <CatchScene {...scene(STEP.catch)} source={source} />
      <KnowScene {...scene(STEP.know)} side={side} />
      <MoveScene {...scene(STEP.move)} stage={stage} onStage={onStage} />
      <NudgeScene {...scene(STEP.nudge)} moment={moment} />
      <SwitchScene {...scene(STEP.switch)} mess={mess} />
      <SeeScene {...scene(STEP.see)} view={view} />
      <IncludedScene {...scene(STEP.included)} open={open} />
    </StageFrame>
  );
};
