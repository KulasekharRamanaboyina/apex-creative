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
import { useTurns } from '../story/useTurns';
import { usePreloaderDone } from '@/lib/preloader';
import { SearchStage } from './SearchStage';
import {
  FIXES,
  INCLUDED,
  LISTINGS,
  MENTIONS,
  MONTHS,
  QUERIES,
  STAYED,
  STEP,
  type Delivery,
  type Fix,
  type Listing,
  type Mention,
  type Month,
  type Query,
} from './content';
import s from './Search.module.css';

/** Where the speed slider stops while it plays by itself. */
const STOPS = [{ id: '1' }, { id: '4' }, { id: '7' }, { id: '10' }];

const waitName = (seconds: number) => `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`;
const speedAdvice = (seconds: number) => {
  if (seconds <= 2) return 'Nice and quick. Everyone stays.';
  if (seconds <= 5) return 'People are starting to go back and try the next shop.';
  return 'Most people have gone. They won’t tell you why.';
};

/**
 * /services/seo. Works like the other service stories: a small flower shop gets found in
 * searches, and the visitor picks the words, fixes the page, speeds it up and puts it on the map.
 */
export const SeoStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const sliderId = useId();
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [query, setQuery] = useState<Query>('fancy');
  const [fix, setFix] = useState<Fix>('before');
  const [seconds, setSeconds] = useState(4);
  const [listing, setListing] = useState<Listing>('none');
  const [mention, setMention] = useState<Mention>('paid');
  const [month, setMonth] = useState<Month>('one');
  const [open, setOpen] = useState<Delivery>('check');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(QUERIES, query, setQuery, turns(STEP.words), 4000);
  useTurns(FIXES, fix, setFix, turns(STEP.page), 3000);
  useTurns(STOPS, String(seconds), (id) => setSeconds(Number(id)), turns(STEP.speed), 3200);
  useTurns(LISTINGS, listing, setListing, turns(STEP.map), 4000);
  useTurns(MENTIONS, mention, setMention, turns(STEP.trust), 4400);
  useTurns(MONTHS, month, setMonth, turns(STEP.results), 3000);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <SearchStage
              step={chapterStep ?? STEP.words}
              inHero={chapterStep === null}
              name={name}
              query={query}
              fix={fix}
              seconds={seconds}
              listing={listing}
              mention={mention}
              month={month}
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
              lines={['Be the', 'one they', 'find']}
              intro="People search for what you sell every day. SEO helps your business show up when they do, without paying for each click."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#words', label: 'Start searching' }}
              ready={ready}
            />

            <Chapter id="words" step={STEP.words} title={'Use their\u00a0words'}>
              <Lead>Shops call it floral artistry. Customers don&apos;t. We find the words people really type when they&apos;re ready to buy.</Lead>
              <Choices
                label="Someone types"
                options={QUERIES}
                value={query}
                onChange={(o) => {
                  setQuery(o.id);
                  take(STEP.words);
                }}
              />
            </Chapter>

            <Chapter id="page" step={STEP.page} title={'Answer the\u00a0question'}>
              <Lead>A good page says what you sell, shows it and gives the price. Fix this one and watch it move up.</Lead>
              <Choices
                label="The page"
                options={FIXES}
                value={fix}
                onChange={(o) => {
                  setFix(o.id);
                  take(STEP.page);
                }}
              />
            </Chapter>

            <Chapter id="speed" step={STEP.speed} title={'Don’t make them\u00a0wait'}>
              <Lead>Nobody likes a slow page, and search engines notice too. Drag the slider and see who sticks around.</Lead>
              <div className="mt-7 max-w-lg lg:mt-10">
                <label htmlFor={sliderId} className="flex items-baseline justify-between gap-4 text-base font-semibold">
                  The page opens in
                  <span className="font-heading text-2xl font-black tracking-tight">{waitName(seconds)}</span>
                </label>
                <input
                  id={sliderId}
                  type="range"
                  min={1}
                  max={STAYED.length}
                  step={1}
                  value={seconds}
                  aria-valuetext={`${waitName(seconds)}, ${STAYED[seconds - 1]} of 12 people still waiting`}
                  onChange={(e) => {
                    setSeconds(Number(e.target.value));
                    take(STEP.speed);
                  }}
                  className={`${s.slider} mt-3`}
                />
                <p className="mt-3 min-h-[3.5em] text-lg leading-relaxed">{speedAdvice(seconds)}</p>
              </div>
            </Chapter>

            <Chapter id="map" step={STEP.map} title={'Get on the\u00a0map'}>
              <Lead>When someone nearby needs flowers, the map is often the first thing they see. Asha is looking now.</Lead>
              <Choices
                label="Your listing is"
                options={LISTINGS}
                value={listing}
                onChange={(o) => {
                  setListing(o.id);
                  take(STEP.map);
                }}
              />
            </Chapter>

            <Chapter id="trust" step={STEP.trust} title="Get talked about">
              <Lead>When a site people trust links to yours, search engines trust you more. It has to be earned, not bought.</Lead>
              <Choices
                label="You get a link from"
                options={MENTIONS}
                value={mention}
                onChange={(o) => {
                  setMention(o.id);
                  take(STEP.trust);
                }}
              />
            </Chapter>

            <Chapter id="results" step={STEP.results} title={'Give it\u00a0time'}>
              <Lead>SEO is slow at first and nobody can promise you first place. But the visits keep coming, long after the work is done.</Lead>
              <Choices
                label="Look at"
                options={MONTHS}
                value={month}
                onChange={(o) => {
                  setMonth(o.id);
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
              title={fitsTitle ? `Ready to be found, ${name}?` : 'Ready to be\u00a0found?'}
            >
              <Lead>Tell us what you sell and where your customers are, and we&apos;ll come back with next steps.</Lead>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--ab-muted)]">
                The flower shop and its numbers are made up. Yours will be different.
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
