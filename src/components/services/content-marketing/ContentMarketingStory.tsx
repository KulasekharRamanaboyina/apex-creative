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
import { ContentStage } from './ContentStage';
import {
  AGES,
  ANGLES,
  CUTS,
  EDITS,
  INCLUDED,
  PACES,
  STEP,
  TOPICS,
  type Age,
  type Angle,
  type Cut,
  type Delivery,
  type Edit,
  type Pace,
  type Topic,
} from './content';

/**
 * /services/content-marketing. Works like the other service stories, styled as
 * an editor's desk: one customer question is followed from search box to results.
 */
export const ContentMarketingStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [topic, setTopic] = useState<Topic>(TOPICS[0]);
  const [angle, setAngle] = useState<Angle>('surprising');
  const [edit, setEdit] = useState<Edit>('edits');
  const [cut, setCut] = useState<Cut>('cut');
  const [pace, setPace] = useState<Pace>('steady');
  const [age, setAge] = useState<Age>('week');
  const [open, setOpen] = useState<Delivery>('plan');

  // These two steps play through by themselves until the visitor takes over
  const [taken, setTaken] = useState({ age: false, open: false });
  useEffect(() => {
    if (reduceMotion || chapterStep !== STEP.last || taken.age) return;
    const next = AGES[AGES.findIndex((a) => a.id === age) + 1];
    if (!next) return;
    const timer = window.setTimeout(() => setAge(next.id), 2600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, chapterStep, taken.age, age]);
  useEffect(() => {
    if (reduceMotion || chapterStep !== STEP.included || taken.open) return;
    const next = INCLUDED[INCLUDED.findIndex((d) => d.id === open) + 1];
    if (!next) return;
    const timer = window.setTimeout(() => setOpen(next.id), 3600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, chapterStep, taken.open, open]);

  const name = typedName.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <ContentStage
              step={chapterStep ?? STEP.question}
              name={name}
              topic={topic}
              angle={angle}
              edit={edit}
              cut={cut}
              pace={pace}
              age={age}
              open={open}
              reduceMotion={reduceMotion}
              ready={ready}
              hero={chapterStep === null ? { playing, toggle: () => setPlaying((p) => !p) } : null}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Worth', 'reading', 'twice']}
              intro="Articles, guides and newsletters that answer what your customers are asking, so they trust you before they ever call."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#question', label: 'Write one with us' }}
              ready={ready}
            />

            <Chapter id="question" step={STEP.question} title="Start with a question">
              <Lead>
                People type their worries into a search box every day. We find the questions you’re the right one to answer.
              </Lead>
              <Choices label="Pick a business" options={TOPICS} value={topic.id} onChange={setTopic} />
            </Chapter>

            <Chapter id="headline" step={STEP.headline} title="Stop the scroll">
              <Lead>
                Nobody opens “Tips and Tricks”. We write headlines people want to open, then make sure the article keeps its promise.
              </Lead>
              <Choices label="Choose an angle" options={ANGLES} value={angle} onChange={(o) => setAngle(o.id)} />
            </Chapter>

            <Chapter id="draft" step={STEP.draft} title="Cut the waffle">
              <Lead>
                Readers leave when nothing’s being said. We take out every line that doesn’t help them, and what’s left hits harder.
              </Lead>
              <Choices label="Watch the edit" options={EDITS} value={edit} onChange={(o) => setEdit(o.id)} />
            </Chapter>

            <Chapter id="reuse" step={STEP.reuse} title="Write once, use often">
              <Lead>
                A good article has more than one life. We cut it into posts, emails, videos and tips, so the same work goes much further.
              </Lead>
              <Choices label="Turn it into" options={CUTS} value={cut} onChange={(o) => setCut(o.id)} />
            </Chapter>

            <Chapter id="rhythm" step={STEP.rhythm} title="Keep showing up">
              <Lead>
                People remember the ones who turn up regularly. We plan a pace you can keep, and one article feeds the days in between.
              </Lead>
              <Choices label="Set the pace" options={PACES} value={pace} onChange={(o) => setPace(o.id)} />
            </Chapter>

            <Chapter id="last" step={STEP.last} title="It keeps working">
              <Lead>
                An advert stops when the budget does. A useful article stays online, so people can go on finding it long after it’s paid for.
              </Lead>
              <Choices
                label="Skip ahead to"
                options={AGES}
                value={age}
                onChange={(o) => {
                  setAge(o.id);
                  setTaken((t) => ({ ...t, age: true }));
                }}
              />
            </Chapter>

            <Chapter id="included" step={STEP.included} title={'What you\u00a0get'}>
              <Lead>Pick one to open it.</Lead>
              <ul className="mt-8 max-w-xl border-t-2 border-[var(--ab-fg)]">
                {INCLUDED.map((item) => (
                  <li key={item.id} className="border-b border-[var(--ab-line)]">
                    <button
                      type="button"
                      aria-expanded={item.id === open}
                      onClick={() => {
                        setOpen(item.id);
                        setTaken((t) => ({ ...t, open: true }));
                      }}
                      className="group block w-full cursor-pointer py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                    >
                      <span
                        className={`-ml-1.5 inline-block bg-[linear-gradient(#ffc900,#ffc900)] bg-no-repeat px-1.5 font-heading text-xl font-black tracking-tight transition-[background-size,color] duration-500 motion-reduce:transition-none sm:text-2xl ${
                          item.id === open ? 'bg-[length:100%_100%] text-[#080908]' : 'bg-[length:0%_100%] underline-offset-4 group-hover:underline'
                        }`}
                      >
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
              step={STEP.headline}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s write the first ${name} story` : 'Let’s write your first story'}
            >
              <Lead>Tell us what you need and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.headline} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
