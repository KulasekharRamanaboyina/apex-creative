'use client';

import React from 'react';
import { motion, MotionConfig } from 'framer-motion';

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Shared page hero for the .apex-page style: optional breadcrumb, a big
 * uppercase title revealed line by line, then intro text and actions.
 * Follows the site theme (ab-paper). Must sit inside an .apex-page wrapper.
 */
export const PageHero: React.FC<{
  lines: string[];
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  breadcrumb?: React.ReactNode;
  /** Smaller title for long text such as article headlines. */
  compact?: boolean;
  /** Extra content under the intro row, e.g. article meta. */
  children?: React.ReactNode;
}> = ({ lines, intro, actions, breadcrumb, compact = false, children }) => (
  <MotionConfig reducedMotion="user">
    <section className="ab-paper relative overflow-hidden border-b border-[var(--ab-line)] pt-32 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {breadcrumb && <div className="mb-8">{breadcrumb}</div>}

        <h1
          className={`font-heading font-black uppercase tracking-[-0.045em] ${
            compact
              ? 'max-w-5xl text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[0.92]'
              : 'text-[clamp(3rem,8.6vw,8.25rem)] leading-[0.86]'
          }`}
        >
          {lines.map((line, i) => (
            <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {(intro || actions || children) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            {(intro || actions) && (
              <div className="mt-10 flex flex-col gap-8 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
                {intro && (
                  <div className="max-w-2xl text-lg leading-relaxed text-[var(--ab-muted)] sm:text-xl">{intro}</div>
                )}
                {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
              </div>
            )}
            {children}
          </motion.div>
        )}
      </div>
    </section>
  </MotionConfig>
);
