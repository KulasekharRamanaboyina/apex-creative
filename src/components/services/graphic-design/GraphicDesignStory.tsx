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
import { GraphicStage } from './GraphicStage';
import {
  FORMATS,
  INCLUDED,
  ORDERS,
  PALETTES,
  PLATES,
  STEP,
  SUBJECTS,
  VOLUMES,
  type Format,
  type Order,
  type PaletteId,
  type Plate,
  type Subject,
  type Volume,
} from './content';

/**
 * /services/graphic-design. Works like the other service stories, but the stage
 * holds a single poster that's never swapped out: each section changes it.
 */
export const GraphicDesignStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [subject, setSubject] = useState<Subject>(SUBJECTS[0]);
  const [order, setOrder] = useState<Order>('grid');
  const [volume, setVolume] = useState<Volume>('speak');
  const [colour, setColour] = useState<PaletteId>('yellow');
  const [plate, setPlate] = useState<Plate>('both');
  const [format, setFormat] = useState<Format>('poster');

  const name = typedName.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <GraphicStage
              step={chapterStep ?? STEP.shape}
              name={name}
              subject={subject}
              order={order}
              volume={volume}
              colour={colour}
              plate={plate}
              format={format}
              reduceMotion={reduceMotion}
              ready={ready}
              hero={chapterStep === null ? { playing, toggle: () => setPlaying((p) => !p) } : null}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Hard to', 'walk', 'past']}
              intro="Posters, packaging, menus, adverts and more. We design things people stop for, and get them ready to print."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#shape', label: 'Design one with us' }}
              ready={ready}
            />

            <Chapter id="shape" step={STEP.shape} title="Say it in shapes">
              <Lead>
                People see the picture before they read a word. We strip your idea back until a few simple shapes can
                tell it.
              </Lead>
              <Choices label="What’s it for?" options={SUBJECTS} value={subject.id} onChange={setSubject} />
            </Chapter>

            <Chapter id="grid" step={STEP.grid} title="Nothing by accident">
              <Lead>
                Behind a good layout is a grid nobody notices. It gives everything a place, so the page feels calm and
                your eye knows where to go.
              </Lead>
              <Choices label="See the difference" options={ORDERS} value={order} onChange={(o) => setOrder(o.id)} />
            </Chapter>

            <Chapter id="type" step={STEP.type} title="Type has a volume">
              <Lead>
                The same words can be a quiet note or a voice across the street. We set yours as loud as the moment
                needs.
              </Lead>
              <Choices label="How loud?" options={VOLUMES} value={volume} onChange={(o) => setVolume(o.id)} />
            </Chapter>

            <Chapter id="colour" step={STEP.colour} title="Fewer colours, used well">
              <Lead>
                One colour leads, one supports and one stands out. Change which one leads and the same design feels
                completely new.
              </Lead>
              <Choices
                label="Who leads?"
                options={PALETTES}
                value={colour}
                onChange={(o) => setColour(o.id)}
              />
            </Chapter>

            <Chapter id="print" step={STEP.print} title="Ready for the press">
              <Lead>
                Ink goes on one colour at a time. We set up the inks, trim marks and paper size, so your printer can
                start straight away.
              </Lead>
              <Choices label="Run the press" options={PLATES} value={plate} onChange={(o) => setPlate(o.id)} />
            </Chapter>

            <Chapter id="sizes" step={STEP.sizes} title="Fits every space">
              <Lead>
                We don’t just shrink it. Each size gets its own layout, so it looks like it was made for that spot.
              </Lead>
              <Choices label="Put it on a" options={FORMATS} value={format} onChange={(o) => setFormat(o.id)} />
            </Chapter>

            <Chapter id="included" step={STEP.sizes} title="What you get">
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
              step={STEP.type}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s get ${name} noticed` : 'Let’s get you noticed'}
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

            <RelatedServices pillarName={pillarName} related={related} step={STEP.type} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
