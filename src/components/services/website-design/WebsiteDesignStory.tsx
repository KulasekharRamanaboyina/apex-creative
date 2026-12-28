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
import { BuildStage } from './BuildStage';
import { usePreloaderDone } from '@/lib/preloader';
import {
  BUSINESSES,
  DEVICES,
  INCLUDED,
  LAYOUTS,
  PALETTES,
  STEP,
  type Business,
  type Device,
  type Layout,
  type Palette,
} from './content';

/**
 * /services/website-design. The right side stays pinned for the whole page and
 * opens on a wall of websites, then shows one being designed; each section on the left moves the build
 * on a step and has a control that changes it. On small screens the stage pins
 * to the top instead.
 */
export const WebsiteDesignStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);

  const ready = usePreloaderDone();

  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [layout, setLayout] = useState<Layout>('split');
  const [business, setBusiness] = useState<Business>(BUSINESSES[0]);
  const [palette, setPalette] = useState<Palette>(PALETTES[0]);
  const [device, setDevice] = useState<Device>('phone');
  const [loadRun, setLoadRun] = useState(0);
  const [alertRun, setAlertRun] = useState(0);

  const name = typedName.trim();
  const inHero = chapterStep === null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          {/* Pinned build: top of the screen on small screens, right side from lg */}
          <div className={STAGE_SLOT}>
            <BuildStage
              step={chapterStep ?? STEP.look}
              name={name}
              layout={layout}
              business={business}
              palette={palette}
              device={device}
              loadRun={loadRun}
              alertRun={alertRun}
              reduceMotion={reduceMotion}
              ready={ready}
              hero={inHero ? { playing, toggle: () => setPlaying((p) => !p) } : null}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Websites', 'worth', 'visiting']}
              intro="Website design and build by one team. Fast to load, true to your brand and easy for customers to get in touch."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#plan', label: 'See how we build it' }}
              ready={ready}
            />

            <Chapter id="plan" step={STEP.plan} title="Planned around one action">
              <Lead>
                Before any colour, we sketch the page in plain boxes. Every part has to lead visitors to the thing you
                want most: a call, a booking or a sale. You approve the sketch before design starts.
              </Lead>
              <Choices label="Try a layout" options={LAYOUTS} value={layout} onChange={(o) => setLayout(o.id)} />
            </Chapter>

            <Chapter id="words" step={STEP.words} title="Clear in five seconds">
              <Lead>
                A new visitor should know what you do, who it&apos;s for and what to do next without scrolling. So the
                words come before the decoration.
              </Lead>
              <Choices label="Pick a business" options={BUSINESSES} value={business.id} onChange={setBusiness} />
            </Chapter>

            <Chapter id="look" step={STEP.look} title="Yours, not a template">
              <Lead>
                Your colours, your photos, your type. We turn them into one system, so every page you add later still
                looks like the same company.
              </Lead>
              <Choices
                label="Try your colours"
                options={PALETTES}
                value={palette.id}
                onChange={setPalette}
                before={(p) => (
                  <span
                    aria-hidden
                    className="size-5 rounded-full border border-[var(--ab-line)]"
                    style={{ background: `linear-gradient(90deg, ${p.accent} 50%, ${p.bg} 50%)` }}
                  />
                )}
              />
            </Chapter>

            <Chapter id="screens" step={STEP.screens} title="Right on every screen">
              <Lead>
                We don&apos;t shrink the desktop page and hope. The layout is worked out again for phones and tablets,
                with buttons a thumb can reach and text people can read.
              </Lead>
              <Choices label="Switch the screen" options={DEVICES} value={device} onChange={(o) => setDevice(o.id)} />
            </Chapter>

            <Chapter id="speed" step={STEP.speed} title="Fast to load, easy to find">
              <Lead>
                Slow pages lose people before they read a word, and Google uses speed as one of its ranking signals. We
                build for a Lighthouse score of 90 or more on speed and accessibility.
              </Lead>
              <button type="button" onClick={() => setLoadRun((n) => n + 1)} className="ab-btn ab-btn-ghost mt-10">
                Load the page again
              </button>
            </Chapter>

            <Chapter id="launch" step={STEP.launch} title="Live and taking enquiries">
              <Lead>
                We test it, launch it and set up analytics, so you can see where visitors come from and what they do.
                Then the site gets to work.
              </Lead>
              <button type="button" onClick={() => setAlertRun((n) => n + 1)} className="ab-btn ab-btn-ghost mt-10">
                Send a test enquiry
              </button>
            </Chapter>

            <Chapter id="included" step={STEP.launch} title="What you get">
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
              step={STEP.launch}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s build the real ${name} website` : 'Let’s build your real website'}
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

            <RelatedServices pillarName={pillarName} related={related} step={STEP.launch} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
