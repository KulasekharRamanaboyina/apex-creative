'use client';

import React, { useRef, useState } from 'react';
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
import { CrmStage } from './CrmStage';
import {
  INCLUDED,
  MESSES,
  MOMENTS,
  SIDES,
  SOURCES,
  STAGES,
  STEP,
  VIEWS,
  type Delivery,
  type Mess,
  type Moment,
  type Side,
  type Source,
  type Stage,
  type View,
} from './content';

/**
 * /services/crm-systems. Works like the other service stories: the page is a small CRM,
 * and one customer goes through it from the first hello to a finished job.
 */
export const CrmSystemsStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [source, setSource] = useState<Source>('website');
  const [side, setSide] = useState<Side>('who');
  const [stage, setStage] = useState<Stage>('new');
  const [moment, setMoment] = useState<Moment>('asks');
  const [mess, setMess] = useState<Mess>('sheet');
  const [view, setView] = useState<View>('week');
  const [open, setOpen] = useState<Delivery>('crm');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(SOURCES, source, setSource, turns(STEP.catch), 4200);
  useTurns(SIDES, side, setSide, turns(STEP.know), 3400);
  useTurns(STAGES, stage, setStage, turns(STEP.move), 2400);
  useTurns(MOMENTS, moment, setMoment, turns(STEP.nudge), 5200);
  useTurns(MESSES, mess, setMess, turns(STEP.switch), 4200);
  useTurns(VIEWS, view, setView, turns(STEP.see), 3800);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <CrmStage
              step={chapterStep ?? STEP.catch}
              inHero={chapterStep === null}
              name={name}
              source={source}
              side={side}
              stage={stage}
              onStage={(next) => {
                setStage(next);
                take(STEP.move);
              }}
              moment={moment}
              mess={mess}
              view={view}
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
              lines={['No lead', 'left', 'behind']}
              intro="A CRM keeps everyone who asks about your business in one place, so each one gets an answer. We set it up around the way you work."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#catch', label: 'Meet Maya' }}
              ready={ready}
            />

            <Chapter id="catch" step={STEP.catch} title={'Catch every\u00a0one'}>
              <Lead>
                People ask in all sorts of places. We connect them to one list, so nobody gets stuck in an inbox you forgot to check.
              </Lead>
              <Choices
                label="They come from"
                options={SOURCES}
                value={source}
                onChange={(o) => {
                  setSource(o.id);
                  take(STEP.catch);
                }}
              />
            </Chapter>

            <Chapter id="know" step={STEP.know} title={'Know who’s\u00a0who'}>
              <Lead>
                Everything about a customer sits on one card. Whoever picks up the phone already knows the story, and the dog’s name.
              </Lead>
              <Choices
                label="On the card"
                options={SIDES}
                value={side}
                onChange={(o) => {
                  setSide(o.id);
                  take(STEP.know);
                }}
              />
            </Chapter>

            <Chapter id="move" step={STEP.move} title={'Keep things moving'}>
              <Lead>
                Every job has a place on the board, in steps that match how you really sell. One look tells you what’s stuck.
              </Lead>
              <Choices
                label="Maya’s door is"
                options={STAGES}
                value={stage}
                onChange={(o) => {
                  setStage(o.id);
                  take(STEP.move);
                }}
              />
            </Chapter>

            <Chapter id="nudge" step={STEP.nudge} title={'Never forget to\u00a0call'}>
              <Lead>
                Following up is easy to mean and hard to do. So we set up messages that send themselves at the right moment.
              </Lead>
              <Choices
                label="When a customer"
                options={MOMENTS}
                value={moment}
                onChange={(o) => {
                  setMoment(o.id);
                  take(STEP.nudge);
                }}
              />
            </Chapter>

            <Chapter id="switch" step={STEP.switch} title={'Bring everyone along'}>
              <Lead>
                Your customers are probably spread across a few places by now. We gather them up, tidy the doubles and move them in.
              </Lead>
              <Choices
                label="Moving out of"
                options={MESSES}
                value={mess}
                onChange={(o) => {
                  setMess(o.id);
                  take(STEP.switch);
                }}
              />
            </Chapter>

            <Chapter id="see" step={STEP.see} title={'See how it’s\u00a0going'}>
              <Lead>
                No more guessing on a Monday morning. Your numbers are on one screen, and they’re the ones you asked for.
              </Lead>
              <Choices
                label="Show me"
                options={VIEWS}
                value={view}
                onChange={(o) => {
                  setView(o.id);
                  take(STEP.see);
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
              step={STEP.see}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={fitsTitle ? `Ready to say hello, ${name}?` : 'Ready to say hello?'}
            >
              <Lead>Tell us how you keep track of customers today, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.see} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
