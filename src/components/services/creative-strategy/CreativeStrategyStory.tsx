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
import { usePreloaderDone } from '@/lib/preloader';
import { StrategyStage } from './StrategyStage';
import {
  ATTENTIONS,
  AXES,
  CAMPAIGNS,
  GOALS,
  INCLUDED,
  NERVES,
  OUTPUTS,
  STEP,
  type Attention,
  type Axis,
  type Campaign,
  type GoalId,
  type Nerve,
  type Output,
} from './content';

/**
 * /services/creative-strategy. Works like the website design and branding
 * pages: the stage on the right stays pinned and plans one campaign, a step
 * per section, and each section has a control that changes it.
 */
export const CreativeStrategyStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [campaign, setCampaign] = useState<Campaign>(CAMPAIGNS[0]);
  const [axis, setAxis] = useState<Axis>(AXES[0]);
  const [nerve, setNerve] = useState<Nerve>('brave');
  const [attention, setAttention] = useState<Attention>('glance');
  const [goal, setGoal] = useState<GoalId>('launch');
  const [output, setOutput] = useState<Output>('poster');

  const name = typedName.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <StrategyStage
              step={chapterStep ?? STEP.audience}
              name={name}
              campaign={campaign}
              axis={axis}
              nerve={nerve}
              attention={attention}
              goal={goal}
              output={output}
              reduceMotion={reduceMotion}
              ready={ready}
              hero={chapterStep === null ? { playing, toggle: () => setPlaying((p) => !p) } : null}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Ideas', 'with a', 'reason']}
              intro="We find out why people aren’t choosing you, then build one clear idea that changes it."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#audience', label: 'See how we plan it' }}
              ready={ready}
            />

            <Chapter id="audience" step={STEP.audience} title="Not for everyone">
              <Lead>
                A message for everybody gets noticed by nobody. We pick the people most likely to say yes, then learn
                what they want and what’s stopping them.
              </Lead>
              <Choices label="Pick a business" options={CAMPAIGNS} value={campaign.id} onChange={setCampaign} />
            </Chapter>

            <Chapter id="gap" step={STEP.gap} title="Find the empty space">
              <Lead>
                We map everything people choose instead of you, then look for the corner nobody has taken. Stand there and
                you’re easy to tell apart.
              </Lead>
              <Choices label="Compare by" options={AXES} value={axis.id} onChange={setAxis} />
            </Chapter>

            <Chapter id="idea" step={STEP.idea} title="One brave idea">
              <Lead>
                You’ll see ideas at different levels of nerve, with our honest view of each. Then we choose the one
                that people will remember and you can stand behind.
              </Lead>
              <Choices label="How brave are you?" options={NERVES} value={nerve} onChange={(o) => setNerve(o.id)} />
            </Chapter>

            <Chapter id="message" step={STEP.message} title="Say the big thing first">
              <Lead>
                People give you a glance before they give you a minute. We put your message in order, so it works even
                if they only catch the first line.
              </Lead>
              <Choices label="How long do they have?" options={ATTENTIONS} value={attention} onChange={(o) => setAttention(o.id)} />
            </Chapter>

            <Chapter id="plan" step={STEP.plan} title={'Every channel, one\u00a0job'}>
              <Lead>
                A poster can’t do an email’s work. Your goal decides which channel leads. The others back it up, each with one
                job and its own weeks.
              </Lead>
              <Choices label="What’s the goal?" options={GOALS} value={goal} onChange={(o) => setGoal(o.id)} />
            </Chapter>

            <Chapter id="brief" step={STEP.brief} title={'A brief people\u00a0use'}>
              <Lead>
                It all fits on one page, and everything gets made from it. Pick a piece and follow the numbers back
                to the&nbsp;brief.
              </Lead>
              <Choices label="Turn it into" options={OUTPUTS} value={output} onChange={(o) => setOutput(o.id)} />
            </Chapter>

            <Chapter id="included" step={STEP.brief} title="What you get">
              <dl className="mt-10 max-w-xl border-t-2 border-[var(--ab-fg)]">
                {INCLUDED.map((item) => (
                  <div key={item.title} className="border-b border-[var(--ab-line)] py-6">
                    <dt className="font-heading text-xl font-black tracking-tight sm:text-2xl">{item.title}</dt>
                    <dd className="mt-2 text-base leading-relaxed text-[var(--ab-muted)] sm:text-lg">{item.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--ab-muted)]">
                There&apos;s no fixed package. We shape the work around your goals, timeline and budget.
              </p>
            </Chapter>

            <Chapter
              id="start"
              step={STEP.idea}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s find the ${name} idea` : 'Let’s find your idea'}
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

            <RelatedServices pillarName={pillarName} related={related} step={STEP.idea} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
