'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { vars } from '../story/AppKit';
import { SocialHero } from './SocialHero';
import { IncludedScene, LookScene, MakeScene, PartnersScene, PlanScene, RepliesScene, TimingScene } from './SocialScenes';
import { RAIL, SAMPLE_NAME, STEP, type Delivery, type Habit, type Kind, type Look, type Partner, type Reply } from './content';

const toneFor = (step: number): Tone => (step === STEP.look || step === STEP.timing || step === STEP.partners ? GOLD : INK);

export const SocialStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  habit: Habit;
  look: Look;
  kind: Kind;
  hour: number;
  reply: Reply;
  partner: Partner;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, habit, look, kind, hour, reply, partner, open, reduceMotion, ready, player }) => {
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing, name: typedName || SAMPLE_NAME });

  return (
    <StageFrame
      description="A sample social media page for a small bakery, with made-up numbers. It goes through planning the month, the look, making posts, timing, replies and working with partners."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
      style={vars({ '--rail-size': 'clamp(0.75rem, 3.3vw, 0.9375rem)' })}
    >
      <SocialHero on={ready && inHero} playing={playing} name={typedName} />
      <PlanScene {...scene(STEP.plan)} habit={habit} />
      <LookScene {...scene(STEP.look)} look={look} />
      <MakeScene {...scene(STEP.make)} kind={kind} />
      <TimingScene {...scene(STEP.timing)} hour={hour} />
      <RepliesScene {...scene(STEP.replies)} reply={reply} />
      <PartnersScene {...scene(STEP.partners)} partner={partner} />
      <IncludedScene {...scene(STEP.included)} open={open} />
    </StageFrame>
  );
};
