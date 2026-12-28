'use client';

import React from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { Bell, Check, Pause, Play } from 'lucide-react';
import { DEVICES, RAIL, STEP, VITALS, type Business, type Device, type Layout, type Palette } from './content';
import { HeroWall } from './HeroWall';
import { LookScene } from './LookScene';
import { PlanScene } from './PlanScene';
import { SampleSite, toDomain } from './SampleSite';
import { WordsScene } from './WordsScene';
import s from './BuildStage.module.css';

const EASE = [0.76, 0, 0.24, 1] as const;

/* ---- Where each screen sits ---- */

/** Offset from the centre (em), scale, stacking order, visible. */
type Pose = [x: number, y: number, scale: number, z: number, on: 0 | 1];
type Poses = Record<Device, Pose>;

const ALONE: Poses = { desktop: [0, 0, 1, 2, 1], tablet: [-30, 12, 0.5, 1, 0], phone: [30, 14, 0.5, 3, 0] };

const TOGETHER: Record<Device, Poses> = {
  phone: { desktop: [-3, -7, 0.86, 1, 1], tablet: [-18, 7, 0.62, 2, 1], phone: [13, 3, 1, 3, 1] },
  tablet: { desktop: [3, -7, 0.86, 1, 1], tablet: [-9, 3, 0.96, 3, 1], phone: [21, 9, 0.66, 4, 1] },
  desktop: { desktop: [0, -4, 1, 1, 1], tablet: [-21, 13, 0.5, 2, 1], phone: [23, 12, 0.56, 3, 1] },
};

const LIVE: Poses = { ...ALONE, desktop: [-2, -2, 0.96, 2, 1], phone: [22, 9, 0.68, 3, 1] };

/** The whole set turns in space from step to step: flat on the desk for the sketch, then upright. */
const TURN: Record<number, { rotateX: number; rotateY: number; rotateZ: number; scale: number }> = {
  [STEP.blank]: { rotateX: 24, rotateY: 0, rotateZ: -9, scale: 0.94 },
  [STEP.plan]: { rotateX: 24, rotateY: 0, rotateZ: -9, scale: 0.94 },
  [STEP.words]: { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 },
  [STEP.look]: { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 },
  [STEP.screens]: { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 },
  [STEP.speed]: { rotateX: 3, rotateY: 9, rotateZ: 0, scale: 0.98 },
  [STEP.launch]: { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 },
};

/* ---- Stage colour per step ---- */

const GOLD = { bg: '#ffc900', fg: '#080908' };
const INK = { bg: '#0b0c0b', fg: '#f5f3ef' };

const toneFor = (step: number, palette: Palette) => {
  if (step === STEP.plan || step === STEP.speed) return INK;
  if (step === STEP.look) return { bg: palette.fg, fg: palette.bg };
  if (step === STEP.screens) return { bg: palette.soft, fg: palette.fg };
  return GOLD;
};

interface BuildStageProps {
  step: number;
  /** Empty until the visitor types one. */
  name: string;
  layout: Layout;
  business: Business;
  palette: Palette;
  device: Device;
  /** Changes to replay the page-load animation; 0 means never played. */
  loadRun: number;
  /** Changes to replay the enquiry alert. */
  alertRun: number;
  reduceMotion: boolean;
  /** Splash screen has lifted, so the entrance can be seen. */
  ready: boolean;
  /** Set while the hero is in view: the stage shows the wall of websites instead of the build. */
  hero: { playing: boolean; toggle: () => void } | null;
}

export const BuildStage: React.FC<BuildStageProps> = ({
  step,
  name: typedName,
  layout,
  business,
  palette,
  device,
  loadRun,
  alertRun,
  reduceMotion,
  ready,
  hero,
}) => {
  const name = typedName || 'Your business';
  const live = step === STEP.launch;
  const planning = hero === null && step === STEP.plan;
  const wording = hero === null && step === STEP.words;
  const looking = hero === null && step === STEP.look;
  const tone = hero ? INK : toneFor(step, palette);
  const poses = step === STEP.screens ? TOGETHER[device] : live ? LIVE : ALONE;

  /* The set leans gently towards the pointer */
  const leanX = useMotionValue(0);
  const leanY = useMotionValue(0);
  const rotateX = useSpring(leanX, { stiffness: 90, damping: 18 });
  const rotateY = useSpring(leanY, { stiffness: 90, damping: 18 });
  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    leanY.set(((e.clientX - box.left) / box.width - 0.5) * 12);
    leanX.set(((e.clientY - box.top) / box.height - 0.5) * -10);
  };
  const settle = () => {
    leanX.set(0);
    leanY.set(0);
  };

  const vars = {
    '--p-bg': palette.bg,
    '--p-fg': palette.fg,
    '--p-accent': palette.accent,
    '--p-on': palette.on,
    '--p-soft': palette.soft,
    color: tone.fg,
  } as React.CSSProperties;

  return (
    <div className={s.stage} style={vars} data-build-stage onPointerMove={handlePointer} onPointerLeave={settle}>
      <p className="sr-only">
        Animation: a sample website being designed step by step, from a plain sketch to a live site.
      </p>

      {/* Each new stage colour wipes up over the last */}
      <div className={s.backdrop} style={{ backgroundColor: tone.bg }} aria-hidden>
        <AnimatePresence initial={false}>
          <motion.div
            key={tone.bg}
            className={s.wash}
            style={{ backgroundColor: tone.bg }}
            initial={reduceMotion ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 }}
            exit={{ zIndex: 0, opacity: 0.999 }}
            transition={{ duration: 0.9, ease: EASE, zIndex: { duration: 0 } }}
          />
        </AnimatePresence>
      </div>

      <motion.div className={s.wallLean} style={{ rotateX, rotateY }}>
        <HeroWall on={ready && hero !== null} playing={hero?.playing === true && !reduceMotion} name={typedName} />
      </motion.div>
      <PlanScene on={planning} name={name} layout={layout} business={business} />
      <WordsScene on={wording} business={business} />
      <div className={s.fade} data-on={hero !== null} aria-hidden />

      <div className={s.body} aria-hidden>
        <div className={s.scene}>
          <motion.div
            className={s.lean}
            initial={{ y: '70%', scale: 0.8, opacity: 0 }}
            animate={hero || planning || wording || looking ? { y: '70%', scale: 0.8, opacity: 0 } : { y: '0%', scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.3 } }}
          >
          <motion.div className={s.lean} style={{ rotateX, rotateY }}>
            <motion.div
              className={s.set}
              initial={false}
              animate={TURN[step]}
              transition={{ duration: reduceMotion ? 0 : 1.1, ease: EASE }}
            >
              {DEVICES.map(({ id }) => {
                const [x, y, scale, z, on] = poses[id];
                return (
                  <div
                    key={id}
                    className={s.pose}
                    data-device={id}
                    data-on={on === 1}
                    style={{ '--x': x, '--y': y, '--s': scale, zIndex: z } as React.CSSProperties}
                  >
                    <SampleSite
                      device={id}
                      step={step}
                      name={name}
                      layout={layout}
                      business={business}
                      loadRun={loadRun}
                    />
                  </div>
                );
              })}
            </motion.div>

            <div className={`${s.panel} ${s.vitals}`} data-on={step === STEP.speed}>
              <b className={s.vitalsTitle}>What Google counts as good</b>
              {VITALS.map((v) => (
                <span key={v.label} className={s.vital}>
                  <span className={s.tick}>
                    <Check strokeWidth={3.5} />
                  </span>
                  <span>{v.label}</span>
                  <b>{v.value}</b>
                </span>
              ))}
            </div>

            <div className={`${s.panel} ${s.alert}`} data-on={live}>
              <div key={alertRun} className={s.alertCard} data-again={alertRun > 0}>
                <span className={s.bell}>
                  <Bell strokeWidth={2.25} />
                </span>
                <span>
                  <b>{business.alert}</b>
                  <span>Sent from {toDomain(name)}</span>
                </span>
              </div>
            </div>
          </motion.div>
          </motion.div>
        </div>
      </div>

      {/* After the devices, so it gets the pointer */}
      <LookScene on={looking} name={name} business={business} palette={palette} reduceMotion={reduceMotion} />

      <div className={s.rail}>
        <nav aria-label="Design steps" className={s.steps}>
          {RAIL.map((r) => (
            <a key={r.id} href={`#${r.id}`} data-done={!hero && step >= r.step} aria-current={!hero && step === r.step ? 'step' : undefined}>
              {r.label}
            </a>
          ))}
        </nav>
        {hero && !reduceMotion && (
          <button
            type="button"
            className={s.toggle}
            onClick={hero.toggle}
            aria-label={hero.playing ? 'Pause animation' : 'Play animation'}
          >
            {hero.playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
};
