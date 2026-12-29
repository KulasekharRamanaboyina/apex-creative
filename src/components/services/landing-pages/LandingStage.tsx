'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { LandingHero } from './LandingHero';
import { FocusScene, FormScene, IncludedScene, MatchScene, OrderScene, ReplyScene, TestScene } from './LandingScenes';
import { RAIL, SAMPLE_NAME, STEP, type Delivery, type Focus, type Form, type Match, type Pick, type Question, type Reply } from './content';

const toneFor = (step: number): Tone => (step === STEP.match || step === STEP.form || step === STEP.reply ? GOLD : INK);

export const LandingStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  focus: Focus;
  match: Match;
  question: Question;
  form: Form;
  pick: Pick;
  reply: Reply;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, focus, match, question, form, pick, reply, open, reduceMotion, ready, player }) => {
  const name = typedName || SAMPLE_NAME;
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing });

  return (
    <StageFrame
      description="A sample landing page offering a free cup of coffee. Paper planes stand for visitors, and each step shows what helps them land on its one button."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
    >
      <LandingHero on={ready && inHero} playing={playing} name={typedName} />
      <FocusScene {...scene(STEP.focus)} name={name} focus={focus} />
      <MatchScene {...scene(STEP.match)} name={name} match={match} />
      <OrderScene {...scene(STEP.order)} name={name} question={question} />
      <FormScene {...scene(STEP.form)} name={name} form={form} />
      <TestScene {...scene(STEP.test)} name={name} pick={pick} />
      <ReplyScene {...scene(STEP.reply)} name={name} reply={reply} />
      <IncludedScene {...scene(STEP.included)} name={name} open={open} />
    </StageFrame>
  );
};
