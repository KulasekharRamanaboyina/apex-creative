'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

const EASE = [0.76, 0, 0.24, 1] as const;

/* ------------------------------------------------------------------ */
/* Hero: masked line reveal on load + scrolling strip of services       */
/* ------------------------------------------------------------------ */

export const AboutHero: React.FC<{ services: { href: string; title: string }[] }> = ({ services }) => {
  const lines = ['Built new.', 'On purpose.'];

  return (
    <MotionConfig reducedMotion="user">
      <section className="ab-paper relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-32 sm:pt-36">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <h1 className="font-heading font-black uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(3.25rem,9.5vw,9rem)]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: EASE, delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="mt-10 flex flex-col gap-8 sm:mt-14 lg:flex-row lg:items-end lg:justify-between"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-[var(--ab-muted)] sm:text-xl">
              APEX Creative is a design and digital marketing agency founded in 2026, for brands that want to
              move fast. Brand strategy, creative craft, websites and growth marketing, handled by one senior team.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="ab-btn ab-btn-gold">
                Start a project
              </Link>
              <Link href="/approach" className="ab-btn ab-btn-ghost">
                See how we work
              </Link>
            </div>
          </motion.div>
        </div>

        <ServiceStrip services={services} />
      </section>
    </MotionConfig>
  );
};

const ServiceStrip: React.FC<{ services: { href: string; title: string }[] }> = ({ services }) => {
  // Few items, so repeat them until one copy is wider than a large screen.
  const looped = Array.from({ length: 3 }, () => services).flat();
  const items = looped.map((s, i) => (
    <li key={`${s.href}-${i}`} className="flex items-center gap-10 pr-10">
      <Link
        href={s.href}
        tabIndex={i < services.length ? undefined : -1}
        className="-my-1 whitespace-nowrap py-1 font-heading text-2xl font-black tracking-tight transition-colors hover:text-[var(--ab-hi)] focus-visible:text-[var(--ab-hi)] focus-visible:outline-none sm:text-4xl"
      >
        {s.title}
      </Link>
      <span aria-hidden className="size-2 rounded-full bg-[var(--ab-gold)]" />
    </li>
  ));

  return (
    <div className="ab-strip mt-16 border-t border-[var(--ab-line)] py-6 sm:mt-20">
      <div className="ab-strip-track flex w-max">
        <ul className="flex">{items}</ul>
        <ul className="flex" aria-hidden>
          {items}
        </ul>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Story: sticky manifesto whose words fill in as you scroll            */
/* ------------------------------------------------------------------ */

const MANIFESTO =
  "Most agencies split strategy, design and marketing across different teams, then spend half the project stitching them back together. We started APEX to keep them in one room. We don't have a decade of case studies to show you. What we do have: senior people on every brief, no templates to recycle, and no old habits to unlearn.";

export const AboutStory: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const words = MANIFESTO.split(' ');

  return (
    <section className="ab-inverse">
      <div ref={ref} className="relative h-[220vh]">
        <div className="sticky top-0 flex min-h-[100svh] items-center">
          <p className="mx-auto max-w-6xl px-5 font-heading text-[clamp(1.75rem,4.2vw,3.6rem)] font-bold leading-[1.12] tracking-[-0.025em] sm:px-8">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
                {w}
              </Word>
            ))}
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-28 sm:px-8 md:grid-cols-2 md:gap-16 sm:pb-36">
        <div className="border-t-2 border-[var(--ab-fg)] pt-6">
          <h2 className="font-heading text-2xl font-black tracking-tight">Our mission</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
            Give ambitious brands one team that can take an idea from strategy to a live, measurable product.
          </p>
        </div>
        <div className="border-t-2 border-[var(--ab-gold)] pt-6">
          <h2 className="font-heading text-2xl font-black tracking-tight">Where we're headed</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
            A studio known for work that is precise, fast and honest about what it can deliver.
          </p>
        </div>
      </div>
    </section>
  );
};

const Word: React.FC<{
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
  children: string;
}> = ({ progress, range, still, children }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="inline-block pr-[0.26em]">
      {children}
    </motion.span>
  );
};

/* ------------------------------------------------------------------ */
/* Numbers: real counts, counted up once when they come into view       */
/* ------------------------------------------------------------------ */

export const AboutNumbers: React.FC = () => {
  const stats: { value: number; text: string; href?: string; link?: string }[] = [
    { value: 4, text: 'core services, run by one senior team', href: '/services', link: 'Browse services' },
    { value: 5, text: 'stages in every project, start to finish', href: '/approach', link: 'Our process' },
    { value: 0, text: 'junior hand-offs or recycled templates' },
  ];

  return (
    <section className="ab-paper border-y border-[var(--ab-line)]">
      <dl className="mx-auto grid max-w-7xl sm:grid-cols-3">
        {stats.map((s, i) => (
          <div
            key={s.text}
            className={`flex flex-col gap-4 border-[var(--ab-line)] px-5 py-10 sm:px-8 sm:py-12 ${i > 0 ? 'border-t sm:border-l sm:border-t-0' : ''}`}
          >
            <dt className="order-2 max-w-[16rem] text-sm leading-snug text-[var(--ab-muted)] sm:text-base">{s.text}</dt>
            <dd className="order-1 font-heading text-[clamp(3.25rem,8vw,6.5rem)] font-black leading-none tracking-[-0.05em]">
              <CountUp to={s.value} />
            </dd>
            {s.href && (
              <Link
                href={s.href}
                className="order-3 -my-2.5 w-fit py-2.5 text-sm font-semibold underline decoration-[var(--ab-gold)] decoration-2 underline-offset-4 hover:text-[var(--ab-hi)]"
              >
                {s.link}
              </Link>
            )}
          </div>
        ))}
      </dl>
    </section>
  );
};

const CountUp: React.FC<{ to: number }> = ({ to }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce || to === 0) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Principles: panels that widen on hover / focus / tap                 */
/* ------------------------------------------------------------------ */

const PRINCIPLES = [
  {
    title: 'Truth in capability',
    body: 'No invented clients, borrowed case studies or inflated numbers. What you see on this site is what we can actually do.',
  },
  {
    title: 'Visual discipline',
    body: 'Clear rules for colour, type and spacing, so your brand looks like itself everywhere it shows up.',
  },
  {
    title: 'Technical speed',
    body: 'Sites that load in under a second and interfaces that stay smooth. Slow feels broken, so we design for fast.',
  },
  {
    title: 'Senior execution',
    body: 'The people you meet are the people doing the work, on every brief, from kickoff to launch.',
  },
];

export const AboutPrinciples: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="ab-inverse py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="max-w-3xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
          What we hold ourselves to
        </h2>

        <div className="mt-14 flex flex-col border-t border-[var(--ab-line)] lg:h-[26rem] lg:flex-row lg:border-t-0">
          {PRINCIPLES.map((p, i) => {
            const isActive = active === i;
            return (
              <div
                key={p.title}
                onMouseEnter={() => setActive(i)}
                className={`relative flex flex-col border-b border-[var(--ab-line)] lg:min-w-0 lg:overflow-hidden lg:border-b-0 lg:border-l lg:last:border-r lg:transition-[flex-grow] lg:duration-[600ms] lg:ease-[cubic-bezier(0.76,0,0.24,1)] ${isActive ? 'lg:grow-[2.6]' : 'lg:grow'} lg:basis-0`}
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-0 h-1 bg-[var(--ab-gold)] transition-all duration-500 ${isActive ? 'w-full' : 'w-0'}`}
                />
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="flex w-full items-start justify-between gap-6 px-1 py-7 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] lg:h-full lg:flex-col lg:justify-end lg:px-7 lg:py-8"
                >
                  <span
                    className={`font-heading text-2xl font-black leading-tight tracking-tight transition-colors duration-300 lg:text-3xl ${isActive ? 'text-[var(--ab-hi)]' : ''}`}
                  >
                    {p.title}
                  </span>
                  <span aria-hidden className="mt-1 text-2xl leading-none lg:hidden">
                    {isActive ? '−' : '+'}
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden lg:absolute lg:left-7 lg:top-8 lg:w-[22rem] lg:!h-auto"
                >
                  <p className="max-w-md pb-8 text-lg leading-relaxed text-[var(--ab-muted)] lg:pb-0">{p.body}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
