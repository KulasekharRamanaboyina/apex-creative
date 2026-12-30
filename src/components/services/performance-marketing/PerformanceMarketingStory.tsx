'use client';

import React, { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  Chapter,
  Choices,
  Lead,
  RelatedServices,
  STAGE_SLOT,
  STORY_GRID,
  StoryHero,
  useChapterStep,
  useReducedMotionSetting,
  type StoryProps,
} from '../story/StoryParts';
import { vars } from '../story/AppKit';
import { useTurns } from '../story/useTurns';
import { usePreloaderDone } from '@/lib/preloader';
import { AdsStage } from './AdsStage';
import { pairsFor, splitAdvice } from './AdsScenes';
import {
  ADS,
  BUDGET,
  CROWDS,
  DAYS,
  INCLUDED,
  PLACES,
  PRICE,
  REPORTS,
  STEP,
  WINNER,
  type Ad,
  type Crowd,
  type Day,
  type Delivery,
  type Place,
  type Report,
} from './content';
import s from './Ads.module.css';

/** Where the money slider stops while it plays by itself. */
const STOPS = [{ id: '300' }, { id: '500' }, { id: '700' }, { id: '1000' }];

/**
 * /services/performance-marketing. Works like the other service stories: a small shoe shop
 * runs ads, and the visitor picks who sees them, which one wins and where the money goes.
 */
export const PerformanceMarketingStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const sliderId = useId();
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [crowd, setCrowd] = useState<Crowd>('everyone');
  const [place, setPlace] = useState<Place>('social');
  const [guess, setGuess] = useState<Ad | null>(null);
  const [best, setBest] = useState(300);
  const [day, setDay] = useState<Day>('one');
  const [report, setReport] = useState<Report>('spent');
  const [open, setOpen] = useState<Delivery>('ads');

  // Each step plays through by itself until the visitor picks something in it.
  // The test waits: its answer only shows after a guess.
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(CROWDS, crowd, setCrowd, turns(STEP.buyers), 3000);
  useTurns(PLACES, place, setPlace, turns(STEP.ads), 3800);
  useTurns(STOPS, String(best), (id) => setBest(Number(id)), turns(STEP.budget), 2200);
  useTurns(DAYS, day, setDay, turns(STEP.reminders), 3400);
  useTurns(REPORTS, report, setReport, turns(STEP.results), 3800);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);
  const guessed = ADS.find(({ id }) => id === guess);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <AdsStage
              step={chapterStep ?? STEP.buyers}
              inHero={chapterStep === null}
              name={name}
              crowd={crowd}
              place={place}
              guess={guess}
              best={best}
              day={day}
              report={report}
              open={open}
              reduceMotion={reduceMotion}
              ready={ready}
              player={{ playing, toggle: () => setPlaying((p) => !p) }}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Ads', 'made to', 'sell']}
              intro="We find your buyers, make the ads and put your money behind the ones that work. Then we show you what it sold."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#buyers', label: 'Run some ads' }}
              ready={ready}
            />

            <Chapter id="buyers" step={STEP.buyers} title={'Find your\u00a0buyers'}>
              <Lead>
                Showing an ad to everyone is a quick way to spend money. We look for the people who already want what you sell.
              </Lead>
              <Choices
                label="Show the ad to"
                options={CROWDS}
                value={crowd}
                onChange={(o) => {
                  setCrowd(o.id);
                  take(STEP.buyers);
                }}
              />
            </Chapter>

            <Chapter id="ads" step={STEP.ads} title={'Make them\u00a0look'}>
              <Lead>
                People don&apos;t go online to see ads. So we make each one for the place it appears, and give people a reason to stop.
              </Lead>
              <Choices
                label="Someone sees it"
                options={PLACES}
                value={place}
                onChange={(o) => {
                  setPlace(o.id);
                  take(STEP.ads);
                }}
              />
            </Chapter>

            <Chapter id="test" step={STEP.test} title={'Let the ads\u00a0race'}>
              <Lead>Nobody knows which ad will win, not even us. So we run a few with the same money and count the sales.</Lead>
              <Choices label="Which one sells the most?" options={ADS} value={guess ?? ''} onChange={(o) => setGuess(o.id)} />
              <p className="mt-6 min-h-[3.5em] max-w-lg text-lg leading-relaxed" aria-live="polite">
                {guessed && (
                  <>
                    <strong className="font-bold">{guessed.id === WINNER ? 'You got it.' : 'Not this time.'}</strong> {guessed.why}
                  </>
                )}
              </p>
            </Chapter>

            <Chapter id="budget" step={STEP.budget} title={'Move the\u00a0money'}>
              <Lead>Put more behind the ad that sells, but not everything. Drag the slider and find the best spot.</Lead>
              <div className="mt-7 max-w-lg lg:mt-10">
                <label htmlFor={sliderId} className="flex items-baseline justify-between gap-4 text-base font-semibold">
                  Money for the best ad
                  <span className="font-heading text-2xl font-black tracking-tight">${best.toLocaleString('en-US')}</span>
                </label>
                <input
                  id={sliderId}
                  type="range"
                  min={0}
                  max={BUDGET}
                  step={50}
                  value={best}
                  aria-valuetext={`$${best} of $${BUDGET}, sells $${pairsFor(best) * PRICE} of shoes`}
                  onChange={(e) => {
                    setBest(Number(e.target.value));
                    take(STEP.budget);
                  }}
                  className={`${s.slider} mt-3`}
                  style={vars({ '--at': `${(best / BUDGET) * 100}%` })}
                />
                <p className="mt-3 min-h-[3.5em] text-lg leading-relaxed">{splitAdvice(best)}</p>
              </div>
            </Chapter>

            <Chapter id="reminders" step={STEP.reminders} title={'Bring them\u00a0back'}>
              <Lead>
                Most people don&apos;t buy the first time. A friendly reminder a couple of days later is often all it takes.
              </Lead>
              <Choices
                label="Follow Neha on"
                options={DAYS}
                value={day}
                onChange={(o) => {
                  setDay(o.id);
                  take(STEP.reminders);
                }}
              />
            </Chapter>

            <Chapter id="results" step={STEP.results} title={'See what it\u00a0sold'}>
              <Lead>Every month you get one clear page. No jargon, just the money that went out and the money that came in.</Lead>
              <Choices
                label="Ask it"
                options={REPORTS}
                value={report}
                onChange={(o) => {
                  setReport(o.id);
                  take(STEP.results);
                }}
              />
            </Chapter>

            <Chapter id="included" step={STEP.included} title={'What you\u00a0get'}>
              <Lead>Pick one to see it.</Lead>
              <ul className="mt-8 max-w-xl border-t-2 border-[var(--ab-fg)]">
                {INCLUDED.map((item, i) => (
                  <li key={item.id} className="border-b border-[var(--ab-line)]">
                    <button
                      type="button"
                      aria-expanded={item.id === open}
                      onClick={() => {
                        setOpen(item.id);
                        take(STEP.included);
                      }}
                      className="group relative block w-full cursor-pointer py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                    >
                      {/* A line runs along the top of the open one */}
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 -top-[3px] h-1 origin-left bg-[var(--ab-gold)] transition-transform duration-700 motion-reduce:transition-none ${
                          item.id === open ? '' : 'scale-x-0'
                        } ${i === 0 ? '' : 'mt-px'}`}
                      />
                      <span className="block font-heading text-xl font-black tracking-tight underline-offset-4 group-hover:underline sm:text-2xl">
                        {item.title}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none ${
                          item.id === open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                        }`}
                      >
                        <span className="block min-h-0 overflow-hidden text-base leading-relaxed text-[var(--ab-muted)] sm:text-lg">
                          <span className="block pt-2">{item.text}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--ab-muted)]">
                There&apos;s no fixed package. We shape the work around your goals, timeline and budget.
              </p>
            </Chapter>

            <Chapter
              id="start"
              step={STEP.included}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={fitsTitle ? `Ready to sell more, ${name}?` : 'Ready to sell\u00a0more?'}
            >
              <Lead>Tell us what you sell and who buys it, and we&apos;ll come back with next steps.</Lead>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--ab-muted)]">
                The shoe shop and its numbers are made up. Yours will be different.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.included} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
