'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { ShopHero } from './ShopHero';
import { BagScene, BrowseScene, ChooseScene, IncludedScene, PayScene, SendScene, StockScene } from './ShopScenes';
import { RAIL, SAMPLE_NAME, STEP, type Aisle, type Delivery, type Leg, type Load, type Pay, type Stock, type Tint } from './content';

const toneFor = (step: number): Tone => (step === STEP.choose || step === STEP.pay || step === STEP.send ? GOLD : INK);

export const ShopStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  aisle: Aisle;
  tint: Tint;
  load: Load;
  pay: Pay;
  stock: Stock;
  leg: Leg;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, aisle, tint, load, pay, stock, leg, open, reduceMotion, ready, player }) => {
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing, name: typedName || SAMPLE_NAME });

  return (
    <StageFrame
      description="A sample shop selling a tee, a tote, a cap and a mug. Each step follows one order, from the shelf to the front door."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
    >
      <ShopHero on={ready && inHero} playing={playing} name={typedName} />
      <BrowseScene {...scene(STEP.browse)} aisle={aisle} />
      <ChooseScene {...scene(STEP.choose)} tint={tint} />
      <BagScene {...scene(STEP.bag)} tint={tint} load={load} />
      <PayScene {...scene(STEP.pay)} pay={pay} />
      <StockScene {...scene(STEP.stock)} tint={tint} stock={stock} />
      <SendScene {...scene(STEP.send)} tint={tint} leg={leg} />
      <IncludedScene {...scene(STEP.included)} tint={tint} open={open} />
    </StageFrame>
  );
};
