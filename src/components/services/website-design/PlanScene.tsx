import React from 'react';
import { MousePointer2 } from 'lucide-react';
import type { Business, Layout } from './content';
import s from './PlanScene.module.css';

type Part = 'nav' | 'photo' | 'headline' | 'sub' | 'action';
/** Left, top, width, height on a 60 × 44 board. */
type Box = [x: number, y: number, w: number, h: number];

const PLANS: Record<Layout, Record<Part, Box>> = {
  split: { nav: [3, 3, 54, 4], photo: [34, 10, 23, 30], headline: [3, 10, 28, 11], sub: [3, 23.5, 25, 5], action: [3, 33, 20, 7] },
  photo: { nav: [3, 3, 54, 4], photo: [3, 9.5, 54, 30.5], headline: [6, 12, 30, 9], sub: [6, 23, 25, 5], action: [6, 32, 20, 7] },
  centred: { nav: [3, 3, 54, 4], photo: [3, 31.5, 54, 8.5], headline: [11, 9, 38, 7.4], sub: [15, 17.6, 30, 3.4], action: [20, 23.6, 20, 6] },
};

const NOTES: Partial<Record<Part, string>> = {
  photo: 'Your real work',
  action: 'The one action',
};

const ORDER: Part[] = ['nav', 'photo', 'headline', 'sub', 'action'];

const place = ([x, y, w, h]: Box) => ({ left: `${x}em`, top: `${y}em`, width: `${w}em`, height: `${h}em` });

/** The plan step: the page's blocks landing one by one on its drawing. */
export const PlanScene: React.FC<{ on: boolean; name: string; layout: Layout; business: Business }> = ({
  on,
  name,
  layout,
  business,
}) => {
  const plan = PLANS[layout];

  const face: Record<Part, React.ReactNode> = {
    nav: (
      <>
        <b>{name}</b>
        <span>{business.links.join('   ')}</span>
      </>
    ),
    // eslint-disable-next-line @next/next/no-img-element
    photo: <img key={business.id} src={business.image} alt="" decoding="async" draggable={false} />,
    headline: business.headline,
    sub: business.sub,
    action: business.action,
  };

  return (
    <div className={s.scene} data-on={on} data-layout={layout} aria-hidden>
      <div className={s.board}>
        <div className={s.floor} />
        <div className={s.sheet} />

        {ORDER.map((part) => (
          <div key={part} className={s.outline} data-part={part} style={place(plan[part])}>
            {NOTES[part] && <span>{NOTES[part]}</span>}
          </div>
        ))}

        {ORDER.map((part, i) => (
          <div
            key={part}
            className={s.block}
            data-part={part}
            style={{ ...place(plan[part]), '--i': i } as React.CSSProperties}
          >
            <div className={s.face}>{face[part]}</div>
          </div>
        ))}

        {/* A visitor's path: headline, photo, then the button */}
        <div
          key={`${layout}-${on}`}
          className={s.visitor}
          style={
            {
              '--x1': `${plan.headline[0] + plan.headline[2] * 0.7}em`,
              '--y1': `${plan.headline[1] + plan.headline[3] * 0.6}em`,
              '--x2': `${plan.photo[0] + plan.photo[2] * 0.6}em`,
              '--y2': `${plan.photo[1] + plan.photo[3] * 0.5}em`,
              '--x3': `${plan.action[0] + plan.action[2] * 0.82}em`,
              '--y3': `${plan.action[1] + plan.action[3] * 0.55}em`,
            } as React.CSSProperties
          }
        >
          <MousePointer2 strokeWidth={1.25} />
        </div>
      </div>
    </div>
  );
};
