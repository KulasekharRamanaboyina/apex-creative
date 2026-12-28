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
import { BrandStage } from './BrandStage';
import {
  BRANDS,
  COLOURS,
  INCLUDED,
  LOGO_STYLES,
  MISUSES,
  PLACES,
  STEP,
  TONES,
  type Brand,
  type BrandColours,
  type LogoStyle,
  type Misuse,
  type Place,
  type ToneId,
} from './content';

/**
 * /services/branding. Works like the website design page: the stage on the
 * right stays pinned and builds one brand, a step per section, and each
 * section has a control that changes it.
 */
export const BrandingStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [brand, setBrand] = useState<Brand>(BRANDS[0]);
  const [colours, setColours] = useState<BrandColours>(BRANDS[0].colours);
  const [logo, setLogo] = useState<LogoStyle>('symbol');
  const [tone, setTone] = useState<ToneId>('friendly');
  const [place, setPlace] = useState<Place>('sign');
  const [misuse, setMisuse] = useState<Misuse>('stretch');

  const name = typedName.trim();

  // Each business starts out in its own colours
  const pickBrand = (next: Brand) => {
    setBrand(next);
    setColours(next.colours);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <BrandStage
              step={chapterStep ?? STEP.idea}
              name={name}
              brand={brand}
              colours={colours}
              logo={logo}
              tone={tone}
              place={place}
              misuse={misuse}
              reduceMotion={reduceMotion}
              ready={ready}
              hero={chapterStep === null ? { playing, toggle: () => setPlaying((p) => !p) } : null}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Brands', 'worth', 'knowing']}
              intro="Your logo, colours and voice, designed as one set. So customers know it’s you before they read the name."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#idea', label: 'See how we build it' }}
              ready={ready}
            />

            <Chapter id="idea" step={STEP.idea} title="Stand for one thing">
              <Lead>
                Most businesses describe themselves with the same few words. We talk to you and look at your
                competitors, then find the one idea only you can own.
              </Lead>
              <Choices label="Pick a business" options={BRANDS} value={brand.id} onChange={pickBrand} />
            </Chapter>

            <Chapter id="logo" step={STEP.logo} title="A logo that works tiny">
              <Lead>
                A logo has to work on a shop sign and in a browser tab. We draw it large, then test it small, in one
                colour and on dark, before you ever see it.
              </Lead>
              <Choices label="Try a logo style" options={LOGO_STYLES} value={logo} onChange={(o) => setLogo(o.id)} />
            </Chapter>

            <Chapter id="colour" step={STEP.colour} title="Known by your colour">
              <Lead>
                One main colour people connect with you, one to give it space and one for the moments that matter. We
                check the contrast too, so everyone can read it.
              </Lead>
              <Choices
                label="Try a colour set"
                options={COLOURS}
                value={colours.id}
                onChange={setColours}
                before={(c) => (
                  <span
                    aria-hidden
                    className="size-5 rounded-full border border-[var(--ab-line)]"
                    style={{ background: `linear-gradient(90deg, ${c.main} 50%, ${c.accent} 50%)` }}
                  />
                )}
              />
            </Chapter>

            <Chapter id="voice" step={STEP.voice} title="Sounds like you">
              <Lead>
                People should recognise you with the logo covered. We set how you speak and the type you speak in, with
                real examples your team can copy.
              </Lead>
              <Choices label="Change the voice" options={TONES} value={tone} onChange={(o) => setTone(o.id)} />
            </Chapter>

            <Chapter id="places" step={STEP.places} title="One look, every place">
              <Lead>
                Your sign, your packaging and your posts should look like one company made them. We design the set
                together, so each one makes the others easier to recognise.
              </Lead>
              <Choices label="See it on" options={PLACES} value={place} onChange={(o) => setPlace(o.id)} />
            </Chapter>

            <Chapter id="rules" step={STEP.rules} title="Hard to get wrong">
              <Lead>
                Printers, agencies and new staff will all use your brand. A short guide shows them what to do and what
                to avoid, so it still looks right years from now.
              </Lead>
              <Choices label="Try to break it" options={MISUSES} value={misuse} onChange={(o) => setMisuse(o.id)} />
            </Chapter>

            <Chapter id="included" step={STEP.rules} title="What you get">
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
              step={STEP.places}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={name ? `Let’s build the ${name} brand` : 'Let’s build your brand'}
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

            <RelatedServices pillarName={pillarName} related={related} step={STEP.places} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
