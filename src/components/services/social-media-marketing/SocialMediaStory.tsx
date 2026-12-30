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
import { SocialStage } from './SocialStage';
import {
  FIRST_HOUR,
  HABITS,
  INCLUDED,
  KINDS,
  LOOKS,
  PARTNERS,
  PEAK,
  REPLIES,
  SEEN,
  STEP,
  hourName,
  mood,
  type Delivery,
  type Habit,
  type Kind,
  type Look,
  type Partner,
  type Reply,
} from './content';
import s from './Social.module.css';

/** Where the time slider stops while it plays by itself. */
const STOPS = [{ id: '8' }, { id: '12' }, { id: '16' }, { id: '21' }];

const timingAdvice = (hour: number) => {
  if (hour === PEAK) return 'Perfect. This is when people want cake.';
  if (Math.abs(hour - PEAK) === 1) return 'So close. Try an hour either side.';
  return hour < PEAK ? 'Too early. Try later in the day.' : 'Too late. The moment has passed.';
};

/**
 * /services/social-media-marketing. Works like the other service stories: a small bakery
 * runs its page, and the visitor picks the plan, the look, the time, the reply and the partner.
 */
export const SocialMediaStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const sliderId = useId();
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [habit, setHabit] = useState<Habit>('whenever');
  const [look, setLook] = useState<Look>('before');
  const [kind, setKind] = useState<Kind>('photo');
  const [hour, setHour] = useState(8);
  const [reply, setReply] = useState<Reply>('nothing');
  const [partner, setPartner] = useState<Partner>('star');
  const [open, setOpen] = useState<Delivery>('month');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(HABITS, habit, setHabit, turns(STEP.plan), 3400);
  useTurns(LOOKS, look, setLook, turns(STEP.look), 3000);
  useTurns(KINDS, kind, setKind, turns(STEP.make), 5200);
  useTurns(STOPS, String(hour), (id) => setHour(Number(id)), turns(STEP.timing), 2200);
  useTurns(REPLIES, reply, setReply, turns(STEP.replies), 4400);
  useTurns(PARTNERS, partner, setPartner, turns(STEP.partners), 3800);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <SocialStage
              step={chapterStep ?? STEP.plan}
              inHero={chapterStep === null}
              name={name}
              habit={habit}
              look={look}
              kind={kind}
              hour={hour}
              reply={reply}
              partner={partner}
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
              lines={['Posts', 'worth a', 'follow']}
              intro="We plan your posts, make them and answer the people who comment. You get a page that looks like you and brings people in."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#plan', label: 'Run the page' }}
              ready={ready}
            />

            <Chapter id="plan" step={STEP.plan} title={'Plan the\u00a0month'}>
              <Lead>Posting is easy on day one. A plan is what keeps you going, so every post is ready before the month begins.</Lead>
              <Choices
                label="You post"
                options={HABITS}
                value={habit}
                onChange={(o) => {
                  setHabit(o.id);
                  take(STEP.plan);
                }}
              />
            </Chapter>

            <Chapter id="look" step={STEP.look} title={'Look like\u00a0you'}>
              <Lead>People decide in a second or two. One clear look, used every time, tells them who you are before they read a word.</Lead>
              <Choices
                label="See the page"
                options={LOOKS}
                value={look}
                onChange={(o) => {
                  setLook(o.id);
                  take(STEP.look);
                }}
              />
            </Chapter>

            <Chapter id="make" step={STEP.make} title={'Bake once, post\u00a0often'}>
              <Lead>You don&apos;t need a new idea every day. One good one can be a photo, a video, a question and a handy tip.</Lead>
              <Choices
                label="Turn the cake into"
                options={KINDS}
                value={kind}
                onChange={(o) => {
                  setKind(o.id);
                  take(STEP.make);
                }}
              />
            </Chapter>

            <Chapter id="timing" step={STEP.timing} title={'Pick the\u00a0moment'}>
              <Lead>The same post does better when people are in the mood for it. Drag the slider and find the best time for cake.</Lead>
              <div className="mt-7 max-w-lg lg:mt-10">
                <label htmlFor={sliderId} className="flex items-baseline justify-between gap-4 text-base font-semibold">
                  Post it at
                  <span className="font-heading text-2xl font-black tracking-tight">{hourName(hour)}</span>
                </label>
                <input
                  id={sliderId}
                  type="range"
                  min={FIRST_HOUR}
                  max={FIRST_HOUR + SEEN.length - 1}
                  step={1}
                  value={hour}
                  aria-valuetext={`${hourName(hour)}, ${mood(hour)}, ${SEEN[hour - FIRST_HOUR]} people see it`}
                  onChange={(e) => {
                    setHour(Number(e.target.value));
                    take(STEP.timing);
                  }}
                  className={`${s.slider} mt-3`}
                />
                <p className="mt-3 min-h-[3.5em] text-lg leading-relaxed">{timingAdvice(hour)}</p>
              </div>
            </Chapter>

            <Chapter id="replies" step={STEP.replies} title={'Talk\u00a0back'}>
              <Lead>A comment is a customer putting their hand up. Meera has a question about cake. What would you do?</Lead>
              <Choices
                label="Your reply"
                options={REPLIES}
                value={reply}
                onChange={(o) => {
                  setReply(o.id);
                  take(STEP.replies);
                }}
              />
            </Chapter>

            <Chapter id="partners" step={STEP.partners} title={'Find the right\u00a0fans'}>
              <Lead>More followers isn&apos;t always better. We look for people your customers already know and trust.</Lead>
              <Choices
                label="Team up with"
                options={PARTNERS}
                value={partner}
                onChange={(o) => {
                  setPartner(o.id);
                  take(STEP.partners);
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
              title={fitsTitle ? `Ready to post, ${name}?` : 'Ready to\u00a0post?'}
            >
              <Lead>Tell us what you do and who you want to reach, and we&apos;ll come back with next steps.</Lead>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--ab-muted)]">
                The bakery and its numbers are made up. Yours will be different.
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
