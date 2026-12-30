'use client';

import React from 'react';
import { GOLD, INK, PAGE, StageFrame, type HeroState, type Tone } from '../story/StageFrame';
import { vars } from '../story/AppKit';
import { ErpHero } from './ErpHero';
import { FinanceScene, IncludedScene, InventoryScene, ProcurementScene, ProductionScene, SalesScene, TeamScene } from './ErpScenes';
import { RAIL, SAMPLE_NAME, STEP, type Delivery, type Item, type Money, type Role, type Sale, type Supply, type Week } from './content';

const toneFor = (step: number): Tone => (step === STEP.inventory || step === STEP.production || step === STEP.team ? GOLD : INK);

export const ErpStage: React.FC<{
  step: number;
  inHero: boolean;
  /** Empty until the visitor types one. */
  name: string;
  sale: Sale;
  item: Item;
  supply: Supply;
  week: Week;
  money: Money;
  role: Role;
  open: Delivery;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  player: NonNullable<HeroState>;
}> = ({ step, inHero, name: typedName, sale, item, supply, week, money, role, open, reduceMotion, ready, player }) => {
  const playing = player.playing && !reduceMotion;
  const scene = (at: number) => ({ on: !inHero && step === at, playing, name: typedName || SAMPLE_NAME });

  return (
    <StageFrame
      description="A sample ERP for a small warehouse. One order goes through sales, inventory, procurement, production, finance and the team."
      tone={inHero ? PAGE : toneFor(step)}
      rail={RAIL}
      step={step}
      hero={inHero ? player : null}
      player={player}
      reduceMotion={reduceMotion}
      plainHero
      // The proper names are long, so small screens set them a little smaller
      style={vars({ '--rail-size': 'clamp(0.59375rem, 2.65vw, 0.9375rem)', '--rail-size-wide': 'clamp(0.75rem, 1.1vw, 0.9375rem)' })}
    >
      <ErpHero on={ready && inHero} playing={playing} name={typedName} />
      <SalesScene {...scene(STEP.sales)} sale={sale} />
      <InventoryScene {...scene(STEP.inventory)} item={item} />
      <ProcurementScene {...scene(STEP.procurement)} supply={supply} />
      <ProductionScene {...scene(STEP.production)} week={week} />
      <FinanceScene {...scene(STEP.finance)} money={money} />
      <TeamScene {...scene(STEP.team)} role={role} />
      <IncludedScene {...scene(STEP.included)} open={open} />
    </StageFrame>
  );
};
