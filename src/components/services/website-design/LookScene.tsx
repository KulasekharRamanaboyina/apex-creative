import React, { useEffect } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ImageIcon, MoveHorizontal } from 'lucide-react';
import type { Business, Palette } from './content';
import s from './LookScene.module.css';

/** Where the dividing line rests, in % from the left. */
const REST = 82;

/** The look step: a stock template is wiped away to show the same page in the client's own brand. */
export const LookScene: React.FC<{
  on: boolean;
  name: string;
  business: Business;
  palette: Palette;
  reduceMotion: boolean;
}> = ({ on, name, business, palette, reduceMotion }) => {
  const split = useMotionValue(REST);
  const left = useMotionTemplate`${split}%`;
  const clipPath = useMotionTemplate`inset(0% 0% 0% ${split}%)`;

  // Wipes across again whenever the section opens or the colours change
  useEffect(() => {
    if (!on) return;
    if (reduceMotion) {
      split.set(REST);
      return;
    }
    split.set(0);
    const wipe = animate(split, REST, { duration: 1.6, delay: 0.7, ease: [0.76, 0, 0.24, 1] });
    return () => wipe.stop();
  }, [on, palette, reduceMotion, split]);

  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    animate(split, Math.min(97, Math.max(3, x)), { duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' });
  };
  const rest = () => animate(split, REST, { duration: reduceMotion ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] });

  return (
    <div className={s.scene} data-on={on} aria-hidden>
      <div className={s.board} onPointerMove={follow} onPointerLeave={rest}>
        <div className={s.page}>
          <div className={s.nav}>
            <b>{name}</b>
            <span>
              {business.links.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </span>
          </div>
          <div className={s.copy}>
            <p className={s.headline} data-long={business.headline.length > 29}>{business.headline}</p>
            <p className={s.sub}>{business.sub}</p>
            <span className={s.action}>{business.action}</span>
          </div>
          <div className={s.photo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={business.id} src={business.image} alt="" decoding="async" draggable={false} />
          </div>
          <div className={s.system}>
            <span className={s.type}>Aa</span>
            {[
              [palette.soft, palette.fg],
              [palette.accent, palette.on],
            ].map(([colour, text], i) => (
              <span key={i} style={{ backgroundColor: colour, color: text }}>
                {colour}
              </span>
            ))}
          </div>
        </div>

        {/* The same page as it comes out of the box */}
        <motion.div className={`${s.page} ${s.template}`} style={{ clipPath }}>
          <div className={s.nav}>
            <b>Your logo</b>
            <span>
              <span>Home</span>
              <span>About</span>
              <span>Page</span>
            </span>
          </div>
          <div className={s.copy}>
            <p className={s.headline}>Your headline goes here.</p>
            <p className={s.sub}>Lorem ipsum dolor sit amet, consectetur elit.</p>
            <span className={s.action}>Click here</span>
          </div>
          <div className={s.photo}>
            <ImageIcon strokeWidth={1.25} />
          </div>
          <div className={s.system}>
            <span className={s.type}>Aa</span>
            <span>#dddddd</span>
            <span>#cccccc</span>
          </div>
        </motion.div>

        <motion.div className={s.divider} style={{ left }}>
          <span className={s.yours}>Yours</span>
          <span className={s.handle}>
            <MoveHorizontal strokeWidth={2.5} />
          </span>
          <span className={s.theirs}>Template</span>
        </motion.div>
      </div>
    </div>
  );
};
