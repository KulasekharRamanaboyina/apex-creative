'use client';

import React from 'react';
import { GOLD, INK, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { SearchHero } from './SearchHero';
import { IncludedScene, MapScene, PageScene, ResultsScene, SpeedScene, TrustScene, WordsScene } from './SearchScenes';
import { RAIL, SAMPLE_NAME, STEP, type Delivery, type Fix, type Listing, type Mention, type Month, type Query } from './content';

const toneFor = (step: number): Tone => (step === STEP.page || step === STEP.map || step === STEP.results ? GOLD : INK);

export const SearchStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  query: Query;
  fix: Fix;
  seconds: number;
  listing: Listing;
  mention: Mention;
  month: Month;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, query, fix, seconds, listing, mention, month, open, reduceMotion, ready, player }) => {
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing, name: typedName || SAMPLE_NAME });

  return (
    <StageFrame
      description="A sample flower shop being found in searches, with made-up numbers. It goes through the words people type, the page they land on, how fast it opens, the map, who recommends the shop and the results."
      tone={inHero ? GOLD : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
    >
      <SearchHero on={ready && inHero} playing={playing} name={typedName} />
      <WordsScene {...scene(STEP.words)} query={query} />
      <PageScene {...scene(STEP.page)} fix={fix} />
      <SpeedScene {...scene(STEP.speed)} seconds={seconds} />
      <MapScene {...scene(STEP.map)} listing={listing} />
      <TrustScene {...scene(STEP.trust)} mention={mention} />
      <ResultsScene {...scene(STEP.results)} month={month} />
      <IncludedScene {...scene(STEP.included)} open={open} />
    </StageFrame>
  );
};
