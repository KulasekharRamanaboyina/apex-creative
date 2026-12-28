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
import { MotionStage } from './MotionStage';
import {
  CHARTS,
  DETAILS,
  EASES,
  INCLUDED,
  JUMP_LOOP,
  REVEALS,
  STEP,
  TELLINGS,
  WORDS,
  type Chart,
  type Delivery,
  type Detail,
  type Ease,
  type Reveal,
  type Telling,
  type Word,
} from './content';

/**
 * /services/motion-graphics. Works like the other service stories, built from
 * nothing but flat shapes and type: every step shows a different kind of movement.
 */
export const MotionGraphicsStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [ease, setEase] = useState<Ease>('springy');
  const [word, setWord] = useState<Word>('drop');
  const [reveal, setReveal] = useState<Reveal>('build');
  const [telling, setTelling] = useState<Telling>('tell');
  const [chart, setChart] = useState<Chart>('people');
  const [detail, setDetail] = useState<Detail>('switch');
  const [open, setOpen] = useState<Delivery>('web');

  // These play through by themselves until the visitor takes over
  const [taken, setTaken] = useState({ ease: false, telling: false, chart: false, open: false });
  useEffect(() => {
    if (reduceMotion || !playing || chapterStep !== STEP.timing || taken.ease) return;
    // Along the word and back in each mood, once everything has dropped into place
    const timer = window.setTimeout(() => setEase(EASES[(EASES.findIndex((e) => e.id === ease) + 1) % EASES.length].id), JUMP_LOOP + 700);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, playing, chapterStep, taken.ease, ease]);
  useEffect(() => {
    if (reduceMotion || !playing || chapterStep !== STEP.explain || taken.telling) return;
    const timer = window.setTimeout(
      () => setTelling(telling === 'tell' ? 'show' : 'tell'),
      TELLINGS.find((o) => o.id === telling)?.ms,
    );
    return () => window.clearTimeout(timer);
  }, [reduceMotion, playing, chapterStep, taken.telling, telling]);
  useEffect(() => {
    if (reduceMotion || !playing || chapterStep !== STEP.numbers || taken.chart) return;
    const timer = window.setTimeout(() => setChart(CHARTS[(CHARTS.findIndex((c) => c.id === chart) + 1) % CHARTS.length].id), 5000);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, playing, chapterStep, taken.chart, chart]);
  useEffect(() => {
    if (reduceMotion || !playing || chapterStep !== STEP.included || taken.open) return;
    const next = INCLUDED[INCLUDED.findIndex((d) => d.id === open) + 1];
    if (!next) return;
    const timer = window.setTimeout(() => setOpen(next.id), 3600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, playing, chapterStep, taken.open, open]);

  const name = typedName.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <MotionStage
              step={chapterStep ?? STEP.timing}
              inHero={chapterStep === null}
              name={name}
              ease={ease}
              word={word}
              reveal={reveal}
              telling={reduceMotion && !taken.telling ? 'show' : telling}
              chart={chart}
              detail={detail}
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
              lines={['Made', 'to', 'move']}
              intro="Eyes go to whatever moves. We animate your logo, your words and your ideas, so people stop, watch and remember."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#timing', label: 'See it move' }}
              ready={ready}
            />

            <Chapter id="timing" step={STEP.timing} title={'Give it some\u00a0life'}>
              <Lead>
                Same dot, same hops. Only the timing changes, and it goes from dull to lovable. We shape every move by hand to give your brand that spark.
              </Lead>
              <Choices label="Change the feel" options={EASES} value={ease} onChange={(o) => {
                  setEase(o.id);
                  setTaken((t) => ({ ...t, ease: true }));
                }} />
            </Chapter>

            <Chapter id="words" step={STEP.words} title={'Make words perform'}>
              <Lead>
                A word can do what it says. Moving type gets your message across fast, even with the sound off.
              </Lead>
              <Choices label="Pick a word" options={WORDS} value={word} onChange={(o) => setWord(o.id)} />
            </Chapter>

            <Chapter id="logo" step={STEP.logo} title={'Wake up your\u00a0logo'}>
              <Lead>
                A second or two of movement gives your logo a personality. Use it to open a video, close an advert or greet people on your site.
              </Lead>
              <Choices label="Choose an entrance" options={REVEALS} value={reveal} onChange={(o) => setReveal(o.id)} />
            </Chapter>

            <Chapter id="explain" step={STEP.explain} title={'Show, don’t tell'}>
              <Lead>
                The same story, two ways. One puts people to sleep. The other they watch to the end, and remember.
              </Lead>
              <Choices label="Your choice" options={TELLINGS} value={reduceMotion && !taken.telling ? 'show' : telling} onChange={(o) => {
                  setTelling(o.id);
                  setTaken((t) => ({ ...t, telling: true }));
                }} />
            </Chapter>

            <Chapter id="numbers" step={STEP.numbers} title={'Make numbers count'}>
              <Lead>
                “72%” is easy to forget. Seventy-two happy faces aren’t. We turn your figures into something people can see, enjoy and remember.
              </Lead>
              <Choices label="Change the chart" options={CHARTS} value={chart} onChange={(o) => {
                  setChart(o.id);
                  setTaken((t) => ({ ...t, chart: true }));
                }} />
            </Chapter>

            <Chapter id="details" step={STEP.details} title={'Small moves matter'}>
              <Lead>
                A switch that snaps, a heart that pops, a tick that says it worked. Little touches make a website or app feel cared for.
              </Lead>
              <Choices label="Try one" options={DETAILS} value={detail} onChange={(o) => setDetail(o.id)} />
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
                        setTaken((t) => ({ ...t, open: true }));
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
              step={STEP.numbers}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s get ${name} moving` : 'Let’s get you moving'}
            >
              <Lead>Tell us what you&apos;d like to bring to life, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.numbers} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
