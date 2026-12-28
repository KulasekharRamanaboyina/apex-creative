'use client';

import React, { useEffect, useState } from 'react';
import { SampleSite } from './SampleSite';
import { STEP, WALL_SITES } from './content';
import s from './BuildStage.module.css';

const COLUMNS = [0, 1, 2].map((c) => WALL_SITES.map((site, index) => ({ site, index })).filter(({ index }) => index % 3 === c));

/** What a site goes through while it's being designed: [step, how long in ms]. */
const PHASES: [number, number][] = [
  [STEP.plan, 1300],
  [STEP.words, 1300],
  [STEP.screens, 1500],
];

/**
 * The hero image: drifting columns of finished websites, tilted and running
 * off every edge. Two at a time go back to a sketch and get designed again.
 */
export const HeroWall: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name }) => {
  // Counts phases; starts on the last one so the wall opens fully finished.
  const [tick, setTick] = useState(PHASES.length - 1);
  const phase = tick % PHASES.length;
  const turn = Math.floor(tick / PHASES.length);

  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setTimeout(() => setTick((t) => t + 1), PHASES[phase][1]);
    return () => window.clearTimeout(timer);
  }, [on, playing, tick, phase]);

  const stepFor = (index: number) =>
    index === (turn * 4) % WALL_SITES.length || index === (turn * 4 + 5) % WALL_SITES.length
      ? PHASES[phase][0]
      : STEP.screens;

  return (
    <div className={s.wall} data-on={on} data-playing={on && playing} aria-hidden>
      <div className={s.columns}>
        {COLUMNS.map((column, c) => (
          <div key={c} className={s.column}>
            {/* Twice over, so the loop has no seam */}
            {[...column, ...column].map(({ site, index }, i) => (
              <div key={i} className={s.tile} data-device={site.device} style={site.colours as React.CSSProperties}>
                <SampleSite
                  device={site.device}
                  step={stepFor(index)}
                  name={name || site.name}
                  layout={site.layout}
                  business={site.business}
                  loadRun={0}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
