'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { BrandMosaic } from './BrandMosaic';
import { ColourScene, IdeaScene, LogoScene, PlacesScene, RulesScene, VoiceScene } from './BrandScenes';
import { RAIL, STEP, type Brand, type BrandColours, type LogoStyle, type Misuse, type Place, type ToneId } from './content';

const toneFor = (step: number, c: BrandColours): Tone => {
  if (step === STEP.idea) return INK;
  if (step === STEP.colour) return { bg: c.ink, fg: c.paper };
  if (step === STEP.voice) return { bg: c.main, fg: c.on };
  if (step === STEP.places) return { bg: c.accent, fg: c.ink };
  return GOLD;
};

export const BrandStage: React.FC<{
  step: number;
  /** Empty until the visitor types one. */
  name: string;
  brand: Brand;
  colours: BrandColours;
  logo: LogoStyle;
  tone: ToneId;
  place: Place;
  misuse: Misuse;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  hero: HeroState;
}> = ({ step, name: typedName, brand, colours, logo, tone, place, misuse, reduceMotion, ready, hero }) => {
  const at = (s: number) => hero === null && step === s;
  const shared = { brand, colours, name: typedName || brand.name };

  return (
    <StageFrame
      description="Animation: a sample brand being built step by step, from one idea to a logo, colours, a voice and the rules for using them."
      tone={hero ? PAGE : toneFor(step, colours)}
      rail={RAIL}
      step={step}
      hero={hero}
      reduceMotion={reduceMotion}
      sharpHero
    >
      <BrandMosaic on={ready && hero !== null} playing={hero?.playing === true && !reduceMotion} name={typedName} />
      <IdeaScene on={at(STEP.idea)} {...shared} />
      <LogoScene on={at(STEP.logo)} {...shared} style={logo} />
      <ColourScene on={at(STEP.colour)} {...shared} />
      <VoiceScene on={at(STEP.voice)} {...shared} tone={tone} />
      <PlacesScene on={at(STEP.places)} {...shared} style={logo} place={place} />
      <RulesScene on={at(STEP.rules)} {...shared} style={logo} misuse={misuse} />
    </StageFrame>
  );
};
