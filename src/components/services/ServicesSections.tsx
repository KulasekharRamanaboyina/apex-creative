'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  MotionConfig,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { ServiceDetail, SERVICE_PILLARS } from '@/lib/services/data';

const EASE = [0.76, 0, 0.24, 1] as const;

type Pillar = (typeof SERVICE_PILLARS)[number];

/* ------------------------------------------------------------------ */
/* Hero: masked line reveal on load + jump links to each service        */
/* ------------------------------------------------------------------ */

export const ServicesHero: React.FC<{ pillars: Pillar[] }> = ({ pillars }) => {
  const lines = ['Brand to growth.', 'One team.'];

  return (
    <MotionConfig reducedMotion="user">
      <section className="ab-paper relative overflow-hidden border-b border-[var(--ab-line)] pt-32 sm:pt-36">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <h1 className="font-heading font-black uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(3rem,8.6vw,8.25rem)]">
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

          <motion.p
            className="mt-10 max-w-2xl text-lg leading-relaxed text-[var(--ab-muted)] sm:mt-12 sm:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            Strategy, identity, content, websites and marketing, handled by one senior team. Start with what you need
            now and add the rest when you&apos;re ready, without briefing a new agency each time.
          </motion.p>
        </div>

        {/* Service jump links */}
        <motion.nav
          aria-label="Our services"
          className="mt-16 border-t border-[var(--ab-line)] sm:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <li
                key={p.id}
                className={`border-[var(--ab-line)] ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
              >
                <a
                  href={`#${p.id.toLowerCase()}`}
                  className="group flex h-full flex-col gap-3 px-5 py-7 outline-none transition-colors hover:bg-[var(--ab-fg)] hover:text-[var(--ab-bg)] focus-visible:bg-[var(--ab-fg)] focus-visible:text-[var(--ab-bg)] sm:px-8 sm:py-9"
                >
                  <span className="font-heading text-lg font-black leading-tight tracking-tight sm:text-xl">{p.name}</span>
                  <span className="hidden text-sm leading-snug text-[var(--ab-muted)] transition-colors group-hover:text-[var(--ab-bg)] group-focus-visible:text-[var(--ab-bg)] sm:block">
                    {p.summary}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      </section>
    </MotionConfig>
  );
};

/* ------------------------------------------------------------------ */
/* The four services, each with what's included                         */
/* ------------------------------------------------------------------ */

export const ServicesList: React.FC<{ pillars: Pillar[]; services: ServiceDetail[] }> = ({ pillars, services }) => (
  <section className="ab-paper pb-10 pt-20 sm:pt-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      {pillars.map((pillar) => {
        const items = services.filter((s) => s.category === pillar.id);
        return (
          <article
            key={pillar.id}
            id={pillar.id.toLowerCase()}
            aria-labelledby={`${pillar.id.toLowerCase()}-title`}
            className="grid scroll-mt-24 gap-10 border-t-2 border-[var(--ab-fg)] pb-20 pt-8 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          >
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2
                id={`${pillar.id.toLowerCase()}-title`}
                className="font-heading text-[clamp(2.5rem,5.2vw,4.75rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]"
              >
                {pillar.name}
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">{pillar.intro}</p>
              <Link href="/contact" className="ab-btn ab-btn-ghost mt-8">
                Talk to us about {pillar.short.toLowerCase()}
              </Link>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--ab-muted)]">What&apos;s included</h3>
              <ul className="mt-4 grid border-t border-[var(--ab-line)] sm:grid-cols-2 sm:gap-x-10">
                {items.map((s) => (
                  <li key={s.slug} className="border-b border-[var(--ab-line)]">
                    <Link
                      href={`/services/${s.slug}`}
                      className="group relative flex h-full items-start justify-between gap-4 py-6 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                    >
                      <span
                        aria-hidden
                        className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[var(--ab-gold)] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:w-full"
                      />
                      <span className="min-w-0">
                        <span className="block font-heading text-xl font-black tracking-tight sm:text-2xl">
                          {s.title.replace(/\s*\(.*\)$/, '')}
                        </span>
                        <span className="mt-2 block text-base leading-relaxed text-[var(--ab-muted)]">
                          {s.shortDescription}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-5 shrink-0 opacity-30 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:size-6"
                        strokeWidth={2.25}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Detail page hero, with jump links to the sections below              */
/* ------------------------------------------------------------------ */

export const ServiceDetailHero: React.FC<{
  title: string;
  statement: string;
  pillar: Pillar;
  sections?: { id: string; label: string; detail: string }[];
}> = ({ title, statement, pillar, sections = [] }) => (
  <MotionConfig reducedMotion="user">
    <section className={`ab-paper relative overflow-hidden border-b border-[var(--ab-line)] pt-32 sm:pt-36 ${sections.length ? '' : 'pb-20 sm:pb-24'}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--ab-muted)]">
            <li>
              <Link href="/services" className="-my-3 inline-block py-3 underline-offset-4 hover:text-[var(--ab-fg)] hover:underline">
                Services
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={`/services#${pillar.id.toLowerCase()}`}
                className="-my-3 inline-block py-3 font-semibold text-[var(--ab-fg)] underline-offset-4 hover:underline"
              >
                {pillar.name}
              </Link>
            </li>
          </ol>
        </nav>

        <h1 className="mt-8 overflow-hidden pb-[0.06em] font-heading font-black uppercase leading-[0.88] tracking-[-0.045em] text-[clamp(2.75rem,7.4vw,7rem)]">
          <motion.span
            className="block"
            initial={{ y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          >
            {title}
          </motion.span>
        </h1>

        <motion.div
          className="mt-10 flex flex-col gap-10 sm:mt-12 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
        >
          <p className="max-w-2xl text-xl leading-relaxed text-[var(--ab-muted)] sm:text-2xl">{statement}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="ab-btn ab-btn-gold">
              Start a project
            </Link>
            <Link href="/services" className="ab-btn ab-btn-ghost">
              All services
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Jump links */}
      {sections.length > 0 && (
      <motion.nav
        aria-label="On this page"
        className="mt-16 border-t border-[var(--ab-line)] sm:mt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <ul className="mx-auto grid max-w-7xl sm:grid-cols-3">
          {sections.map((sec, i) => (
            <li key={sec.id} className={`border-[var(--ab-line)] ${i > 0 ? 'border-t sm:border-l sm:border-t-0' : ''}`}>
              <a
                href={`#${sec.id}`}
                className="group flex h-full items-center justify-between gap-4 px-5 py-6 outline-none transition-colors hover:bg-[var(--ab-fg)] hover:text-[var(--ab-bg)] focus-visible:bg-[var(--ab-fg)] focus-visible:text-[var(--ab-bg)] sm:px-8 sm:py-8"
              >
                <span>
                  <span className="block font-heading text-lg font-black tracking-tight sm:text-xl">{sec.label}</span>
                  <span className="mt-1 block text-sm text-[var(--ab-muted)] transition-colors group-hover:text-[var(--ab-bg)] group-focus-visible:text-[var(--ab-bg)]">
                    {sec.detail}
                  </span>
                </span>
                <ArrowDown aria-hidden className="size-5 opacity-50 transition-all group-hover:translate-y-0.5 group-hover:opacity-100" strokeWidth={2.25} />
              </a>
            </li>
          ))}
        </ul>
      </motion.nav>
      )}
    </section>
  </MotionConfig>
);

/* ------------------------------------------------------------------ */
/* Process: a line fills as you scroll and lights each step in turn     */
/* ------------------------------------------------------------------ */

export const ServiceProcess: React.FC<{
  steps: ServiceDetail['process'];
  /** Grid columns from md up, as a literal Tailwind class. */
  cols?: string;
}> = ({ steps, cols = 'md:grid-cols-3' }) => {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const [reached, setReached] = useState(reduce ? steps.length : 0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce) return;
    // Step i lights up once the line reaches its marker.
    const next = steps.filter((_, i) => v >= (steps.length === 1 ? 0 : i / (steps.length - 1)) - 0.02).length;
    setReached(next);
  });

  return (
    <ol ref={ref} className={`relative mt-16 grid gap-12 md:gap-10 ${cols}`}>
      {/* Track + fill: vertical on mobile, horizontal from md */}
      <span aria-hidden className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-[var(--ab-line)] md:bottom-auto md:left-0 md:right-0 md:top-[0.6875rem] md:h-px md:w-auto" />
      <motion.span
        aria-hidden
        className="absolute bottom-2 left-[0.6875rem] top-2 w-[3px] -translate-x-px origin-top bg-[var(--ab-gold)] md:hidden"
        style={{ scaleY: reduce ? 1 : progress }}
      />
      <motion.span
        aria-hidden
        className="absolute left-0 right-0 top-[0.6875rem] hidden h-[3px] -translate-y-px origin-left bg-[var(--ab-gold)] md:block"
        style={{ scaleX: reduce ? 1 : progress }}
      />

      {steps.map((step, i) => {
        const on = i < reached;
        return (
          <li
            key={step.step}
            className={`relative pl-12 transition-opacity duration-500 md:pl-0 md:pt-14 ${on ? '' : 'opacity-45'}`}
          >
            <span
              aria-hidden
              className={`absolute left-0 top-0 grid size-6 place-items-center rounded-full border-2 transition-colors duration-500 ${
                on ? 'border-[var(--ab-gold)] bg-[var(--ab-gold)]' : 'border-[var(--ab-line)] bg-[var(--ab-bg)]'
              }`}
            >
              <span className={`size-2 rounded-full transition-colors duration-500 ${on ? 'bg-[#080908]' : 'bg-transparent'}`} />
            </span>
            <span
              className={`block font-heading text-5xl font-black leading-none tracking-[-0.04em] transition-colors duration-500 sm:text-6xl ${
                on ? 'text-[var(--ab-hi)]' : 'text-[var(--ab-line)]'
              }`}
            >
              {step.step}
            </span>
            <h3 className="mt-5 font-heading text-2xl font-black tracking-tight">{step.name}</h3>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-[var(--ab-muted)]">{step.desc}</p>
          </li>
        );
      })}
    </ol>
  );
};
