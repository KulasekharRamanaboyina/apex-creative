'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { usePreloaderDone } from '@/lib/preloader';

// WebGL orb is client-only and loads after first paint.
const HeroOrb = dynamic(() => import('./HeroOrb').then((m) => m.HeroOrb), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } }),
};

const lineUp: Variants = {
  hidden: { y: '105%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 1, ease: EASE, delay: 0.35 + i * 0.12 } }),
};

export const LandingHero: React.FC = () => {
  const ready = usePreloaderDone();
  const state = ready ? 'show' : 'hidden';
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  return (
    <section className="apex-hero-screen relative flex flex-col overflow-hidden bg-[#f5f3ef] pt-[4.5rem] text-[#080908] sm:pt-20">
      {/* Backdrop: soft gold glow behind the orb + faint dot grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#080908_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffc900]/20 blur-[150px] lg:left-[64%]" />

      {/* Phones: title / globe / copy stacked.  Desktop: title top-left, copy bottom-left, globe fills the right. */}
      <div className="apex-hero-grid relative z-10 mx-auto min-h-0 w-full max-w-7xl flex-1 2xl:max-w-[96rem] px-5 pb-6 sm:px-8 sm:pb-10 lg:gap-x-10 lg:pb-12">
        <h1 className="apex-hero-area-title self-start pt-3 md:pt-4 font-heading text-[clamp(2.2rem,4.3vw,4.1rem)] font-extrabold leading-[0.95] tracking-[-0.045em] lg:pt-[23svh]">
          <span className="sr-only">Creative that reaches the apex.</span>
          {['Creative that', 'reaches the'].map((line, i) => (
            <span key={line} aria-hidden="true" className="block overflow-x-visible overflow-y-clip whitespace-nowrap pb-[0.08em]">
              <motion.span variants={lineUp} custom={i} initial="hidden" animate={state} className="block">
                {line}
                {i === 1 && (
                  <>
                    {' '}
                    <span className="apex-serif-accent">apex.</span>
                  </>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* ---------- Globe ---------- */}
        <div className="apex-hero-area-orb relative -mx-5 flex min-h-[160px] flex-col items-center sm:mx-0 md:pt-3 lg:pt-4">
          {/* hint / hovered tile name (not on phones) */}
          <motion.div
            variants={fadeUp}
            custom={1.1}
            initial="hidden"
            animate={state}
            className="apex-hero-chip pointer-events-none relative z-10 hidden h-8 md:flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-xs font-medium sm:h-9"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1.5v-2a1.5 1.5 0 0 1 3 0V12m0-1v-.5a1.5 1.5 0 0 1 3 0V12m0 0v-.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-5-2.7L4.2 15.6a1.6 1.6 0 0 1 2.6-1.8L8 15" />
            </svg>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={hoverLabel ?? 'hint'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className={hoverLabel ? 'font-semibold' : 'opacity-70'}
              >
                {hoverLabel ?? 'Drag to spin · hover a tile'}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="relative -mt-1 min-h-0 w-full flex-1"
          >
            <HeroOrb play={ready} onHoverLabel={setHoverLabel} className="absolute inset-0" />
          </motion.div>
        </div>

        {/* ---------- Supporting copy + CTAs ---------- */}
        <div className="apex-hero-area-copy flex flex-col items-start self-end md:pt-3 lg:pt-0 lg:pb-[7svh]">
          <motion.p
            variants={fadeUp}
            custom={0.7}
            initial="hidden"
            animate={state}
            className="max-w-sm text-sm leading-relaxed text-[#080908]/70 sm:text-base"
          >
            Strategy, visual craft, 3D direction and digital growth, brought together under one roof.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={0.8}
            initial="hidden"
            animate={state}
            className="mt-4 grid w-full grid-cols-2 gap-3 sm:mt-6 sm:flex sm:w-auto sm:flex-wrap"
          >
            <Link
              href="/services"
              className="apex-gradient-bg inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold shadow-lg shadow-[#ffc900]/25 transition-transform duration-300 hover:-translate-y-0.5 sm:px-6 sm:py-3"
            >
              <span className="sm:hidden">Our services</span>
              <span className="hidden sm:inline">Explore our services</span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#080908]/20 px-4 py-2.5 text-[13px] font-semibold sm:px-6 sm:py-3 text-[#080908] transition-colors duration-300 hover:border-[#ffc900] hover:bg-[#ffc900] hover:text-[#080908]"
            >
              Start a project
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={0.9}
            initial="hidden"
            animate={state}
            className="mt-5 hidden text-[11px] font-medium uppercase tracking-[0.18em] text-[#080908]/50 sm:block"
          >
            Branding · Design · 3D &amp; Motion · Web · SEO
          </motion.p>
        </div>
      </div>
    </section>
  );
};
