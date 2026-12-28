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
import { VideoStage } from './VideoStage';
import {
  CAPTIONS,
  FILMS,
  GRADES,
  INCLUDED,
  MIXES,
  PACES,
  SHAPES,
  STEP,
  type Caption,
  type Delivery,
  type Film,
  type Grade,
  type Mix,
  type Pace,
  type Shape,
} from './content';

/**
 * /services/video-editing. Works like the other service stories, styled as an
 * editing suite: one short film stays on the timeline and every step edits it.
 */
export const VideoEditingStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [film, setFilm] = useState<Film>(FILMS[0]);
  const [pace, setPace] = useState<Pace>('steady');
  const [mix, setMix] = useState<Mix>('mixed');
  const [grade, setGrade] = useState<Grade>('natural');
  const [caption, setCaption] = useState<Caption>('big');
  const [shape, setShape] = useState<Shape>('tall');
  const [open, setOpen] = useState<Delivery>('film');

  // The list plays through by itself until the visitor takes over
  const [taken, setTaken] = useState(false);
  useEffect(() => {
    if (reduceMotion || chapterStep !== STEP.included || taken) return;
    const next = INCLUDED[INCLUDED.findIndex((d) => d.id === open) + 1];
    if (!next) return;
    const timer = window.setTimeout(() => setOpen(next.id), 3600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, chapterStep, taken, open]);

  const name = typedName.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <VideoStage
              step={chapterStep ?? STEP.takes}
              inHero={chapterStep === null}
              name={name}
              film={film}
              pace={pace}
              mix={mix}
              grade={grade}
              caption={caption}
              shape={shape}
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
              lines={['Cut to', 'the good', 'part']}
              intro="Send us your footage. We turn it into a video people watch to the end, and remember you for."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#takes', label: 'See how we cut it' }}
              ready={ready}
            />

            <Chapter id="takes" step={STEP.takes} title="Lose the bad takes">
              <Lead>
                A shoot leaves you with hours of clips. We watch every one and keep only the moments that tell your story.
              </Lead>
              <Choices label="Pick a film" options={FILMS} value={film.id} onChange={setFilm} />
            </Chapter>

            <Chapter id="pace" step={STEP.pace} title="Keep them watching">
              <Lead>
                {'Cut too slowly and people leave. Cut too fast and they’re lost. We find the pace that suits your story. Drag the timeline to\u00a0explore.'}
              </Lead>
              <Choices label="Change the pace" options={PACES} value={pace} onChange={(o) => setPace(o.id)} />
            </Chapter>

            <Chapter id="sound" step={STEP.sound} title="Hear every word">
              <Lead>
                People forgive a plain picture, but not bad sound. We clean up the voice and dip the music whenever someone speaks.
              </Lead>
              <Choices label="Change the mix" options={MIXES} value={mix} onChange={(o) => setMix(o.id)} />
            </Chapter>

            <Chapter id="colour" step={STEP.colour} title={'Give it a\u00a0mood'}>
              <Lead>
                Footage comes out of the camera flat and grey. We bring back the colour, then match every shot so it feels like one film.
              </Lead>
              <Choices label="Choose a look" options={GRADES} value={grade} onChange={(o) => setGrade(o.id)} />
            </Chapter>

            <Chapter id="captions" step={STEP.captions} title={'Works on\u00a0mute'}>
              <Lead>
                On a train or at a desk, people often watch with the sound off. Good captions make sure they still get the message.
              </Lead>
              <Choices label="Add captions" options={CAPTIONS} value={caption} onChange={(o) => setCaption(o.id)} />
            </Chapter>

            <Chapter id="sizes" step={STEP.sizes} title="One film, every screen">
              <Lead>
                We don’t just chop off the sides. We reframe every shot for each shape, so the important part stays in view.
              </Lead>
              <Choices label="Change the shape" options={SHAPES} value={shape} onChange={(o) => setShape(o.id)} />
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
                        setTaken(true);
                      }}
                      className="group relative block w-full cursor-pointer py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                    >
                      {/* A playhead's line runs along the open one */}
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
              step={STEP.sizes}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s cut the ${name} film` : 'Let’s cut your first film'}
            >
              <Lead>Tell us what you&apos;ve filmed, or what you&apos;d like to, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.sizes} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
