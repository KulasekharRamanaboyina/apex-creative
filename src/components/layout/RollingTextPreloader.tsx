'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Rolling-text preloader, modelled on the GSAP "Rolling Text" demo.
 *
 * Each character is a small 3D drum (two faces at 90° to each other).
 * GSAP rotates every drum on its X axis with a stagger, so a wave rolls
 * across the word: the front copy tips up and away while the next copy
 * rolls in from underneath.
 */

// APEX in off-white (black where the splash is white, see index.css), CREATIVE in brand yellow (both faces of each letter).
const WORDS = [
  { text: 'APEX', color: 'var(--splash-text, #f5f3ef)' },
  { text: 'CREATIVE', color: '#ffc900' },
];

export const RollingTextPreloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const drums = gsap.utils.toArray<HTMLElement>('[data-roll-drum]');

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(root, { autoAlpha: 1 });
        gsap.delayedCall(0.6, () => doneRef.current());
        return;
      }

      // ~1.5s in total: quick fade-in, then the staggered roll.
      gsap
        .timeline({ onComplete: () => doneRef.current() })
        .to(root, { autoAlpha: 1, duration: 0.2, ease: 'none' })
        .fromTo(
          drums,
          { rotationX: 0 },
          {
            rotationX: 90,
            duration: 0.9,
            ease: 'power2.inOut',
            stagger: { each: 0.045, from: 'start' },
          },
          0.1,
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const faceBase: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
  };

  return (
    <div ref={rootRef} className="relative" style={{ visibility: 'hidden', opacity: 0 }}>
      <span className="sr-only">APEX CREATIVE</span>
      <div
        aria-hidden="true"
        className="flex flex-wrap justify-center gap-x-[0.3em] font-display font-medium uppercase leading-none tracking-[-0.01em] text-[clamp(2rem,6vw,5rem)]"
      >
        {WORDS.map(({ text: word, color }) => (
          <span key={word} className="flex" style={{ perspective: '4em' }}>
            {word.split('').map((char, i) => (
              <span
                key={`${word}-${i}`}
                data-roll-drum
                className="relative inline-block"
                style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 50% -0.5em' }}
              >
                {/* invisible copy keeps the letter's width in the line */}
                <span className="invisible">{char}</span>
                {/* front face */}
                <span style={{ ...faceBase, color, WebkitTextFillColor: color }}>{char}</span>
                {/* bottom face: rolls up to the front as the drum turns */}
                <span
                  style={{
                    ...faceBase,
                    // rotate about the drum's centre (0.5em behind the front face)
                    transformOrigin: '50% 50% -0.5em',
                    transform: 'rotateX(-90deg)',
                    color,
                    // dark theme sets a white fill on <body>, which would win over color
                    WebkitTextFillColor: color,
                  }}
                >
                  {char}
                </span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
};
