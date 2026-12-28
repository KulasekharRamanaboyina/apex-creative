'use client';

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowUpRight, PencilLine } from 'lucide-react';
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

const EASE = [0.76, 0, 0.24, 1] as const;

/* Read this way (not framer's hook) so the first client render matches the
   prerendered HTML: the setting changes which elements are on the page. */
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;
const watchReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

/* ---- Controls ---- */

const CHIP =
  'inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] px-5 text-base font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ab-bg)]';

function Choices<T extends { id: string; label: string }>({
  label,
  options,
  value,
  onChange,
  before,
}: {
  label: string;
  options: readonly T[];
  value: string;
  onChange: (option: T) => void;
  before?: (option: T) => React.ReactNode;
}) {
  const labelId = useId();
  return (
    <div className="mt-7 lg:mt-10" role="group" aria-labelledby={labelId}>
      <p id={labelId} className="text-base font-semibold">
        {label}
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={o.id === value}
            onClick={() => onChange(o)}
            className={`${CHIP} ${
              o.id === value
                ? 'border-[var(--ab-fg)] bg-[var(--ab-fg)] text-[var(--ab-bg)]'
                : 'border-[var(--ab-line)] hover:border-[var(--ab-fg)]'
            }`}
          >
            {before?.(o)}
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---- Left-column sections ---- */

const GUTTER = 'px-5 sm:px-8 lg:pl-[clamp(2rem,4vw,6rem)] lg:pr-10';

/** The heading's words rise into place one after another. */
const RiseWords: React.FC<{ text: string }> = ({ text }) =>
  text.split(' ').map((word, i) => (
    <React.Fragment key={`${word}-${i}`}>
      <span className="inline-block max-w-full overflow-hidden pb-[0.08em] align-top">
        <motion.span
          className="inline-block max-w-full"
          variants={{ hidden: { y: '110%' }, shown: { y: '0%', transition: { duration: 0.8, ease: EASE, delay: i * 0.07 } } }}
        >
          {word}
        </motion.span>
      </span>{' '}
    </React.Fragment>
  ));

const Chapter: React.FC<{
  id: string;
  step: number;
  title: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, step, title, children, className = 'ab-paper' }) => (
  <section
    id={id}
    data-step={step}
    aria-labelledby={`${id}-title`}
    className={`${className} ${GUTTER} flex scroll-mt-[max(40svh,300px)] flex-col justify-center py-12 max-lg:min-h-[70svh] max-lg:justify-start lg:min-h-[100svh] lg:scroll-mt-0 lg:py-28 [@media(max-height:500px)_and_(max-width:1023px)]:scroll-mt-0`}
  >
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
      <h2
        id={`${id}-title`}
        className="max-w-xl break-words font-heading text-[clamp(2.25rem,4.5vw,5.25rem)] font-black uppercase leading-[0.86] tracking-[-0.045em]"
      >
        <RiseWords text={title} />
      </h2>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 24 },
          shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.25 } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  </section>
);

const Lead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ab-muted)] sm:text-xl">{children}</p>
);

/* ---- Page ---- */

export interface RelatedService {
  slug: string;
  title: string;
  description: string;
}

/**
 * /services/website-design. The right side stays pinned for the whole page and
 * opens on a wall of websites, then shows one being designed; each section on the left moves the build
 * on a step and has a control that changes it. On small screens the stage pins
 * to the top instead.
 */
export const WebsiteDesignStory: React.FC<{
  pillarName: string;
  pillarHref: string;
  related: RelatedService[];
}> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useSyncExternalStore(watchReducedMotion, prefersReducedMotion, () => false);
  const contentRef = useRef<HTMLDivElement>(null);

  const ready = usePreloaderDone();

  // null while the hero is in view
  const [chapterStep, setChapterStep] = useState<number | null>(null);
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

  // The section crossing a line 65% down the screen is the current one.
  useEffect(() => {
    const sections = contentRef.current?.querySelectorAll<HTMLElement>('[data-step]') ?? [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const value = (entry.target as HTMLElement).dataset.step;
          setChapterStep(value === 'hero' ? null : Number(value));
        }
      },
      { rootMargin: '-65% 0px -35% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const entrance = (delay: number) => ({ duration: 1, ease: EASE, delay });

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className="ab-paper relative lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Pinned build: top of the screen on small screens, right side from lg */}
          <div className="sticky top-0 z-10 h-[40svh] min-h-[300px] lg:col-start-2 lg:row-start-1 lg:h-[100svh] [@media(max-height:500px)_and_(max-width:1023px)]:relative">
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
            {/* Hero */}
            <section
              data-step="hero"
              className={`ab-ink ${GUTTER} flex flex-col justify-center pb-16 pt-10 lg:min-h-[100svh] lg:pb-8 lg:pt-20`}
            >
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--ab-muted)]">
                  <li>
                    <Link href="/services" className="-my-3 inline-block py-3 underline-offset-4 hover:text-[var(--ab-fg)] hover:underline">
                      Services
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li>
                    <Link href={pillarHref} className="-my-3 inline-block py-3 font-semibold text-[var(--ab-fg)] underline-offset-4 hover:underline">
                      {pillarName}
                    </Link>
                  </li>
                </ol>
              </nav>

              <h1 className="mt-6 lg:mt-[min(1.5rem,3svh)] font-heading text-[clamp(3rem,14.5vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.05em] lg:text-[clamp(3.5rem,min(6.4vw,12svh),9rem)]">
                {['Websites', 'worth', 'visiting'].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.06em]">
                    <motion.span
                      className={`block ${i === 2 ? 'text-[var(--ab-hi)]' : ''}`}
                      initial={{ y: '105%' }}
                      animate={ready ? { y: '0%' } : undefined}
                      transition={entrance(0.1 + i * 0.12)}
                    >
                      {line}{' '}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={entrance(0.5)}
              >
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ab-muted)] lg:mt-[min(1.5rem,2.6svh)] lg:leading-normal">
                  Website design and build by one team. Fast to load, true to your brand and easy for customers to get
                  in touch.
                </p>

                <label
                  htmlFor="wd-name"
                  className="mt-8 block max-w-md cursor-text border-2 border-[var(--ab-fg)] px-5 py-3 lg:mt-[min(2rem,3.2svh)] transition-colors focus-within:bg-[var(--ab-fg)] focus-within:text-[var(--ab-bg)]"
                >
                  <span className="flex items-center justify-between gap-3 text-base font-semibold">
                    See it with your name on it
                    <PencilLine aria-hidden className="size-5 shrink-0" strokeWidth={2.25} />
                  </span>
                  <input
                    id="wd-name"
                    type="text"
                    value={typedName}
                    onChange={(e) => setTypedName(e.target.value)}
                    maxLength={24}
                    autoComplete="organization"
                    placeholder="Your business name"
                    className="mt-1 w-full bg-transparent py-1 font-heading text-2xl font-black tracking-tight outline-none placeholder:text-current placeholder:opacity-55 sm:text-[1.75rem]"
                  />
                </label>

                <div className="mt-8 flex flex-wrap gap-3 lg:mt-[min(2rem,3.2svh)]">
                  <Link href="/contact" className="ab-btn ab-btn-gold">
                    Start a project
                  </Link>
                  <a href="#plan" className="ab-btn ab-btn-ghost">
                    See how we build it
                  </a>
                </div>
              </motion.div>
            </section>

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

            {related.length > 0 && (
              <section data-step={STEP.launch} className={`ab-paper ${GUTTER} py-20 lg:py-28`}>
                <h2 className="border-b-2 border-[var(--ab-fg)] pb-5 font-heading text-2xl font-black tracking-tight sm:text-3xl">
                  Also in {pillarName}
                </h2>
                <ul>
                  {related.map((rel) => (
                    <li key={rel.slug} className="border-b border-[var(--ab-line)]">
                      <Link
                        href={`/services/${rel.slug}`}
                        className="group flex items-start justify-between gap-4 py-6 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                      >
                        <span className="min-w-0">
                          <span className="block font-heading text-xl font-black tracking-tight decoration-[var(--ab-gold)] decoration-2 underline-offset-4 group-hover:underline">
                            {rel.title}
                          </span>
                          <span className="mt-2 block text-base leading-relaxed text-[var(--ab-muted)]">{rel.description}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="mt-1 size-6 shrink-0 text-[var(--ab-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={2.25}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
