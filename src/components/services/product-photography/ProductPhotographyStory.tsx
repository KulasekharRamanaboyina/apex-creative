'use client';

import React, { useEffect, useRef, useState } from 'react';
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
import { usePreloaderDone } from '@/lib/preloader';
import { PhotoStage } from './PhotoStage';
import {
  BACKDROPS,
  INCLUDED,
  LIGHTS,
  RANGES,
  RETOUCHES,
  SPOTS,
  STEP,
  USES,
  type Backdrop,
  type Delivery,
  type Light,
  type Range,
  type Retouch,
  type Spot,
  type Use,
} from './content';

/** Shows each option in turn while `running`. */
function useTurns<T extends string>(options: readonly { id: T }[], value: T, onChange: (id: T) => void, running: boolean, ms: number) {
  useEffect(() => {
    if (!running) return;
    const next = options[(options.findIndex((o) => o.id === value) + 1) % options.length];
    const timer = window.setTimeout(() => onChange(next.id), ms);
    return () => window.clearTimeout(timer);
  }, [options, value, onChange, running, ms]);
}

/**
 * /services/product-photography. Works like the other service stories, as one photo
 * shoot: the same pair of headphones is lit, set, retouched and put to use.
 */
export const ProductPhotographyStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [light, setLight] = useState<Light>('side');
  const [backdrop, setBackdrop] = useState<Backdrop>('bold');
  const [spot, setSpot] = useState<Spot>('cushion');
  const [retouch, setRetouch] = useState<Retouch>('before');
  const [range, setRange] = useState<Range>('mixed');
  const [use, setUse] = useState<Use>('shop');
  const [open, setOpen] = useState<Delivery>('shop');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(LIGHTS, light, setLight, turns(STEP.light), 3200);
  useTurns(BACKDROPS, backdrop, setBackdrop, turns(STEP.backdrop), 4000);
  useTurns(SPOTS, spot, setSpot, turns(STEP.detail), 3800);
  useTurns(RETOUCHES, retouch, setRetouch, turns(STEP.retouch), 2800);
  useTurns(RANGES, range, setRange, turns(STEP.range), 2800);
  useTurns(USES, use, setUse, turns(STEP.uses), 4800);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3600);

  const name = typedName.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <PhotoStage
              step={chapterStep ?? STEP.light}
              inHero={chapterStep === null}
              name={name}
              light={light}
              backdrop={backdrop}
              spot={spot}
              retouch={retouch}
              half={reduceMotion && !taken.includes(STEP.retouch)}
              range={reduceMotion && !taken.includes(STEP.range) ? 'matched' : range}
              use={use}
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
              lines={['Worth', 'a closer', 'look']}
              intro="Online, people can’t pick your product up. So the photo has to do it for them. We light it, style it and polish it until they want one."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#light', label: 'Step into the studio' }}
              ready={ready}
            />

            <Chapter id="light" step={STEP.light} title={'Light does the\u00a0talking'}>
              <Lead>
                Same headphones, same spot. Move the light and they go from everyday to must-have.{' '}
                <span className="max-lg:hidden">Move your mouse over the picture to try it.</span>
              </Lead>
              <Choices label="Move the light" options={LIGHTS} value={light} onChange={(o) => {
                  setLight(o.id);
                  take(STEP.light);
                }} />
            </Chapter>

            <Chapter id="backdrop" step={STEP.backdrop} title={'Set the\u00a0scene'}>
              <Lead>
                Clean for your shop, bold for your ads, dramatic for the big launch. The backdrop tells people how to feel.
              </Lead>
              <Choices label="Change the backdrop" options={BACKDROPS} value={backdrop} onChange={(o) => {
                  setBackdrop(o.id);
                  take(STEP.backdrop);
                }} />
            </Chapter>

            <Chapter id="detail" step={STEP.detail} title={'Go on, get\u00a0closer'}>
              <Lead>
                The soft cushion. The clean metal edge. The switch you want to press. Close-ups show the quality people can’t touch through a screen.{' '}
                <span className="max-lg:hidden">Move your mouse over the photo to look around.</span>
              </Lead>
              <Choices label="Look closer at" options={SPOTS} value={spot} onChange={(o) => {
                  setSpot(o.id);
                  take(STEP.detail);
                }} />
            </Chapter>

            <Chapter id="retouch" step={STEP.retouch} title={'Dust? What\u00a0dust?'}>
              <Lead>
                The camera sees everything, even that fingerprint. We clean up the marks and get the colour right, and your product still looks like itself.
              </Lead>
              <Choices label="Compare" options={RETOUCHES} value={retouch} onChange={(o) => {
                  setRetouch(o.id);
                  take(STEP.retouch);
                }} />
            </Chapter>

            <Chapter id="range" step={STEP.range} title={'One happy family'}>
              <Lead>
                Photos taken on different days look like different shops. We match the light, size and angle, so your whole range belongs together.
              </Lead>
              <Choices label="Line them up" options={RANGES} value={reduceMotion && !taken.includes(STEP.range) ? 'matched' : range} onChange={(o) => {
                  setRange(o.id);
                  take(STEP.range);
                }} />
            </Chapter>

            <Chapter id="uses" step={STEP.uses} title={'One shoot, many uses'}>
              <Lead>
                We plan the shoot around where the photos will go, so one shoot covers your shop, your feed and your ads.
              </Lead>
              <Choices label="See it on" options={USES} value={use} onChange={(o) => {
                  setUse(o.id);
                  take(STEP.uses);
                }} />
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
              step={STEP.uses}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s shoot ${name}` : 'Ready for your close-up?'}
            >
              <Lead>Tell us what you sell, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.uses} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
