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
import { LandingStage } from './LandingStage';
import {
  FOCUSES,
  FORMS,
  INCLUDED,
  MATCHES,
  PICKS,
  QUESTIONS,
  REPLIES,
  STEP,
  type Delivery,
  type Focus,
  type Form,
  type Match,
  type Pick,
  type Question,
  type Reply,
} from './content';

/**
 * /services/landing-pages. Works like the other service stories: visitors are paper
 * planes, and each step shows what helps them land on one page's one button.
 */
export const LandingPagesStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [focus, setFocus] = useState<Focus>('home');
  const [match, setMatch] = useState<Match>('mismatch');
  const [question, setQuestion] = useState<Question>('what');
  const [form, setForm] = useState<Form>('long');
  const [pick, setPick] = useState<Pick>('none');
  const [reply, setReply] = useState<Reply>('them');
  const [open, setOpen] = useState<Delivery>('page');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(FOCUSES, focus, setFocus, turns(STEP.focus), 4600);
  useTurns(MATCHES, match, setMatch, turns(STEP.match), 5200);
  useTurns(QUESTIONS, question, setQuestion, turns(STEP.order), 3000);
  useTurns(FORMS, form, setForm, turns(STEP.form), 5600);
  useTurns(REPLIES, reply, setReply, turns(STEP.reply), 4800);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <LandingStage
              step={chapterStep ?? STEP.focus}
              inHero={chapterStep === null}
              name={name}
              focus={focus}
              match={match}
              question={question}
              form={form}
              pick={pick}
              reply={reply}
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
              lines={['Stick', 'the', 'landing']}
              intro="Someone tapped your ad. Now what? We build the page they land on: one offer, one button, and every reason to say yes."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#focus', label: 'See how they land' }}
              ready={ready}
            />

            <Chapter id="focus" step={STEP.focus} title={'One page. One\u00a0job.'}>
              <Lead>
                A homepage has something for everyone, so people wander off. A landing page has one offer and one button. Nothing else to click, nowhere to get lost.
              </Lead>
              <Choices label="Send visitors to a" options={FOCUSES} value={focus} onChange={(o) => {
                  setFocus(o.id);
                  take(STEP.focus);
                }} />
            </Chapter>

            <Chapter id="match" step={STEP.match} title={'Keep your\u00a0word'}>
              <Lead>
                If the ad says free coffee, the page should too. Same words, same picture, and people know at once they’re in the right place.
              </Lead>
              <Choices label="When they arrive" options={MATCHES} value={match} onChange={(o) => {
                  setMatch(o.id);
                  take(STEP.match);
                }} />
            </Chapter>

            <Chapter id="order" step={STEP.order} title={'Answer before they\u00a0ask'}>
              <Lead>
                Everyone who lands has the same few questions, in the same order. We build the page to answer them one by one, right down to the button.
              </Lead>
              <Choices label="They’re thinking" options={QUESTIONS} value={question} onChange={(o) => {
                  setQuestion(o.id);
                  take(STEP.order);
                }} />
            </Chapter>

            <Chapter id="form" step={STEP.form} title={'Ask for\u00a0less'}>
              <Lead>
                Every extra box is a reason to leave. We ask only for what you need today. The rest can wait until you’ve met.
              </Lead>
              <Choices label="Try the" options={FORMS} value={form} onChange={(o) => {
                  setForm(o.id);
                  take(STEP.form);
                }} />
            </Chapter>

            <Chapter id="test" step={STEP.test} title={'Don’t guess. Test.'}>
              <Lead>
                Two versions, real visitors, one winner. Go on, which page do you think gets more taps? This test is made up, but yours won’t be.
              </Lead>
              <Choices label="Pick a winner" options={PICKS} value={pick} onChange={(o) => {
                  setPick(o.id);
                  take(STEP.test);
                }} />
            </Chapter>

            <Chapter id="reply" step={STEP.reply} title={'Always say\u00a0thanks'}>
              <Lead>
                The moment someone signs up, they get a proper thank you. And you get their details, with a note of what brought them in.
              </Lead>
              <Choices label="Right after they tap" options={REPLIES} value={reply} onChange={(o) => {
                  setReply(o.id);
                  take(STEP.reply);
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
              step={STEP.reply}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={fitsTitle ? `Ready for take-off, ${name}?` : 'Ready for take-off?'}
            >
              <Lead>Tell us what you&apos;re offering, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.reply} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
