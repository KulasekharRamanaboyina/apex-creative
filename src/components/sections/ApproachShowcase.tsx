'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface ApproachStep {
  number: string;
  title: string;
  subtitle: string;
  desc: string;
  points: string[];
  /** Unsplash photo base URL (no query); crops and sizes are built here. */
  image: string;
  imageAlt: string;
}

const EASE = [0.76, 0, 0.24, 1] as const;

/** Unsplash crop at an exact size, focused on the most detailed region. */
const crop = (base: string, w: number, h: number) =>
  `${base}?auto=format&fit=crop&crop=entropy&w=${w}&h=${h}&q=85 ${w}w`;

const srcSet = (base: string, sizes: [number, number][]) => sizes.map(([w, h]) => crop(base, w, h)).join(', ');

/**
 * Service-showcase list for the approach stages.
 *
 * Each stage is a numbered row. Hovering (or focusing / tapping) a row slides a
 * highlight behind it, reveals its photo card with a wipe-and-zoom (the photo
 * shifts from greyscale to colour) and staggers in its deliverables; the other rows
 * fade back. The card tilts toward the cursor with depth-layered parallax.
 * Rows keep a fixed height so nothing shifts under the cursor. On touch
 * screens, with no hover, each card reveals as its row scrolls into view.
 */
export const ApproachShowcase: React.FC<{ steps: ApproachStep[] }> = ({ steps }) => {
  const [active, setActive] = useState(0);
  const [pointerInside, setPointerInside] = useState(false);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="border-t border-[#080908]/10"
        onMouseEnter={() => setPointerInside(true)}
        onMouseLeave={() => setPointerInside(false)}
      >
        {steps.map((step, i) => (
          <ShowcaseRow
            key={step.number}
            step={step}
            total={steps.length}
            isActive={active === i}
            dimmed={canHover && pointerInside && active !== i}
            canHover={canHover}
            onActivate={() => setActive(i)}
          />
        ))}
      </div>
    </MotionConfig>
  );
};

const ShowcaseRow: React.FC<{
  step: ApproachStep;
  total: number;
  isActive: boolean;
  dimmed: boolean;
  canHover: boolean;
  onActivate: () => void;
}> = ({ step, total, isActive, dimmed, canHover, onActivate }) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const revealed = canHover ? isActive : inView;

  return (
    <motion.article
      ref={ref}
      tabIndex={0}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      animate={{ opacity: dimmed ? 0.3 : 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="group relative isolate grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 px-0 lg:px-6 py-10 lg:py-12 border-b border-[#080908]/10 outline-none cursor-default focus-visible:ring-2 focus-visible:ring-[#ffc900] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-sm"
    >
      {/* Highlight that glides from row to row */}
      {canHover && isActive && (
        <motion.div
          layoutId="approach-row-highlight"
          transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          className="pointer-events-none absolute inset-x-0 inset-y-2 -z-10 rounded-[1.75rem] bg-[#080908]/5 border border-[#080908]/10"
        />
      )}

      {/* Number + progress tick */}
      <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start gap-3">
        <span className="text-sm font-mono font-bold text-[#ffc900]">({step.number})</span>
        <span className="text-[10px] font-mono text-[#080908]/50">/ {String(total).padStart(2, '0')}</span>
      </div>

      {/* Title + subtitle */}
      <div className="lg:col-span-4 space-y-3">
        <h2 className="flex items-start gap-3 text-3xl sm:text-5xl font-heading font-black tracking-tight uppercase leading-[0.95] text-[#080908]">
          <motion.span
            animate={{ x: revealed && canHover ? 6 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {step.title}
          </motion.span>
          <motion.span
            aria-hidden
            animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : -8, y: revealed ? 0 : 8, rotate: revealed ? 0 : -45 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mt-1 text-[#ffc900]"
          >
            <ArrowUpRight className="w-7 h-7 sm:w-9 sm:h-9" strokeWidth={2.5} />
          </motion.span>
        </h2>
        <p className="text-xs font-mono text-[#ffc900] font-semibold uppercase tracking-wider">
          {step.subtitle}
        </p>
      </div>

      {/* Description + deliverables list */}
      <div className="lg:col-span-4 space-y-6">
        <p className="text-sm sm:text-base text-[#080908]/75 font-sans leading-relaxed">{step.desc}</p>
        <div>
          <span className="block mb-1 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#080908]/50">
            Key deliverables
          </span>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            {step.points.map((pt, i) => (
              <motion.li
                key={pt}
                initial={false}
                animate={{ y: revealed ? 0 : 6, opacity: revealed ? 1 : 0.6 }}
                transition={{ duration: 0.45, ease: EASE, delay: revealed ? 0.15 + i * 0.07 : 0 }}
                className="relative flex items-baseline gap-3 py-3 border-t border-[#080908]/10"
              >
                {/* Gold rule draws across the divider when the row activates */}
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ scaleX: revealed ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: revealed ? 0.2 + i * 0.07 : 0 }}
                  className="absolute left-0 -top-px h-px w-10 origin-left bg-[#ffc900]"
                />
                <span className="text-[10px] font-mono font-bold text-[#ffc900] tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-[13px] font-heading font-semibold leading-snug text-[#080908]">
                  {pt}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Visual card */}
      <div className="lg:col-span-3">
        <StageCard step={step} revealed={revealed} interactive={canHover} />
      </div>
    </motion.article>
  );
};

/* ------------------------------------------------------------------ */
/* Photo card: wipe-and-zoom reveal, cursor tilt, layered parallax     */
/* ------------------------------------------------------------------ */

const StageCard: React.FC<{
  step: ApproachStep;
  revealed: boolean;
  interactive: boolean;
}> = ({ step, revealed, interactive }) => {
  const px = useMotionValue(0); // -0.5 … 0.5 across the card
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 20 });
  const sy = useSpring(py, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const glareX = useTransform(sx, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(sy, [-0.5, 0.5], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.35), transparent 55%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="[perspective:900px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div
        initial={false}
        animate={{
          clipPath: revealed ? 'inset(0% 0% 0% 0% round 1.5rem)' : 'inset(100% 0% 0% 0% round 1.5rem)',
        }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ rotateX, rotateY }}
        className="relative aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden bg-[rgb(8,9,8)] shadow-2xl"
      >
        {/* Photo: zooms out and gains colour as it reveals, drifts with the cursor */}
        <ParallaxLayer x={sx} y={sy} depth={-14} className="absolute -inset-4">
          <picture className="block h-full w-full">
            {/* Desktop: tall 4:5 card */}
            <source
              media="(min-width: 1024px)"
              srcSet={srcSet(step.image, [[600, 750], [900, 1125], [1200, 1500]])}
              sizes="380px"
            />
            {/* Mobile / tablet: wide 16:10 card */}
            <motion.img
            src={`${step.image}?auto=format&fit=crop&crop=entropy&w=1200&h=750&q=85`}
            srcSet={srcSet(step.image, [[800, 500], [1200, 750], [1600, 1000], [2000, 1250]])}
            sizes="(min-width: 1024px) 380px, 100vw"
            alt={step.imageAlt}
            loading="lazy"
            decoding="async"
            draggable={false}
            initial={false}
            animate={{
              scale: revealed ? 1 : 1.35,
              filter: revealed ? 'grayscale(0) brightness(1)' : 'grayscale(1) brightness(0.7)',
            }}
            transition={{ duration: 1.1, ease: EASE }}
            className="h-full w-full object-cover"
          />
          </picture>
        </ParallaxLayer>

        {/* Legibility gradient + warm brand tint */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(8,9,8)]/85 via-[rgb(8,9,8)]/10 to-[rgb(8,9,8)]/30" />
        <div className="pointer-events-none absolute inset-0 bg-[rgb(255,201,0)] mix-blend-soft-light opacity-25" />

        {/* Labels (front layer) */}
        <ParallaxLayer x={sx} y={sy} depth={12} className="absolute inset-0 flex flex-col justify-between p-5">
          <motion.div
            initial={false}
            animate={{ y: revealed ? 0 : -12, opacity: revealed ? 1 : 0 }}
            transition={{ duration: 0.6, delay: revealed ? 0.35 : 0, ease: EASE }}
            className="flex items-center justify-between"
          >
            <span className="px-2.5 py-1 rounded-full bg-[rgb(255,201,0)] text-[rgb(8,9,8)] text-[10px] font-mono font-bold uppercase tracking-widest">
              Stage {step.number}
            </span>
            <span className="w-2 h-2 rounded-full bg-[rgb(255,201,0)] animate-pulse" />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ y: revealed ? 0 : 16, opacity: revealed ? 1 : 0 }}
            transition={{ duration: 0.6, delay: revealed ? 0.45 : 0, ease: EASE }}
            className="flex items-end justify-between gap-3"
          >
            <div className="space-y-1">
              <span className="block text-lg font-heading font-black uppercase tracking-tight text-[rgb(245,243,239)]">
                {step.title}
              </span>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[rgb(245,243,239)]/70">
                {step.subtitle}
              </span>
            </div>
            <span className="text-5xl font-heading font-black leading-none tracking-tighter text-[rgb(255,201,0)]">
              {step.number}
            </span>
          </motion.div>
        </ParallaxLayer>

        {/* Glare follows the cursor */}
        {interactive && (
          <motion.div
            aria-hidden
            style={{ backgroundImage: glare }}
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
          />
        )}
      </motion.div>
    </div>
  );
};

const ParallaxLayer: React.FC<{
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  className?: string;
  children: React.ReactNode;
}> = ({ x, y, depth, className, children }) => {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);
  return (
    <motion.div style={{ x: tx, y: ty }} className={className}>
      {children}
    </motion.div>
  );
};
