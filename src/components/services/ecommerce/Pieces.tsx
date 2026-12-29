import React from 'react';
import { fitLines, toLines } from '../story/lines';
import { PRICES, type Kind, type Tint } from './content';
import s from './Shop.module.css';

/* The parts every scene is made of. Everything is drawn on a 600 by 440 board. */

export const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

/**
 * Each photo's width for a height of 1, and the spot for the name: its middle and
 * its size, as shares of the photo's width and height.
 */
const PHOTOS: Record<Kind, { ratio: number; x: number; y: number; w: number; h: number }> = {
  tee: { ratio: 655 / 620, x: 0.5, y: 0.4, w: 0.43, h: 0.3 },
  tote: { ratio: 418 / 620, x: 0.5, y: 0.62, w: 0.76, h: 0.36 },
  cap: { ratio: 556 / 360, x: 0.5, y: 0.56, w: 0.5, h: 0.32 },
  mug: { ratio: 459 / 460, x: 0.65, y: 0.54, w: 0.52, h: 0.4 },
};

export const widthOf = (kind: Kind, h: number) => PHOTOS[kind].ratio * h;

/** A product with the business's name on it. `x` is its middle, `y` its top, `h` its height. */
export const Product: React.FC<{ kind: Kind; tint: Tint; x: number; y: number; h: number; name: string; className?: string }> = ({
  kind,
  tint,
  x,
  y,
  h,
  name,
  className,
}) => {
  const p = PHOTOS[kind];
  const w = p.ratio * h;
  const lines = toLines(name);
  const size = Math.min(h * 0.17, fitLines(lines, w * p.w, h * p.h));
  return (
    <g className={className}>
      <image href={`/images/shop/${kind}-${tint}.webp`} x={x - w / 2} y={y} width={w} height={h} />
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + (p.x - 0.5) * w}
          y={y + p.y * h + (i - (lines.length - 1) / 2) * size * 0.95 + size * 0.35}
          textAnchor="middle"
          fontSize={size}
          className={s.print}
          data-on={tint}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export const Button: React.FC<{ x: number; y: number; w: number; h?: number; label: string; className?: string }> = ({ x, y, w, h = 56, label, className = '' }) => (
  <g className={`${s.button} ${className}`}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} />
    <text x={x + w / 2} y={y + h * 0.64} textAnchor="middle" fontSize={h * 0.4}>
      {label}
    </text>
  </g>
);

/** The shopping bag, with how many things are in it. Drawn around its middle. */
export const Bag: React.FC<{ count: number }> = ({ count }) => (
  <>
    <circle r="36" fill="#ffffff" />
    <path d="M-15 -8H15L18 19H-18Z" fill="#080908" />
    <path d="M-8 -5V-10A8 8 0 0 1 8 -10V-5" fill="none" stroke="#080908" strokeWidth="4" />
    <g key={count} className={s.count} transform="translate(26 -26)">
      <circle r="17" fill="#080908" stroke="#ffffff" strokeWidth="3" />
      <text y="6.5" textAnchor="middle" fontSize={count > 99 ? 13 : 18} fill="#ffffff">
        {count}
      </text>
    </g>
  </>
);

/** The shop's name, shrunk to fit `width`. */
export const Brand: React.FC<{ x: number; y: number; width: number; size: number; name: string; anchor?: 'start' | 'middle'; fill?: string }> = ({
  x,
  y,
  width,
  size,
  name,
  anchor = 'start',
  fill,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={Math.min(size, width / (Array.from(name).length * 0.66))} fill={fill} className={s.head}>
    {name}
  </text>
);

export const Tick: React.FC<{ x: number; y: number; r: number; className?: string }> = ({ x, y, r, className }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={className}>
      <circle r={r} fill="#ffc900" />
      <path d={`M${-r * 0.42} 0l${r * 0.32} ${r * 0.34} ${r * 0.54} ${-r * 0.62}`} fill="none" stroke="#080908" strokeWidth={r * 0.24} />
    </g>
  </g>
);

/** The bag sliding out over the shop, 300 by 440. */
export const BagPanel: React.FC<{ tint: Tint; kinds: Kind[]; name: string; freeFrom: number }> = ({ tint, kinds, name, freeFrom }) => {
  const total = kinds.reduce((sum, kind) => sum + PRICES[kind], 0);
  const left = freeFrom - total;
  return (
    <>
      <rect width="300" height="440" fill="#ffffff" />
      <text x="24" y="50" fontSize="30" className={s.head}>
        Your bag
      </text>
      {kinds.map((kind, i) => (
        <g key={kind} transform={`translate(0 ${72 + i * 82})`}>
          <g className={s.slideIn}>
            <rect x="24" width="74" height="72" fill="#e4e1d9" />
            <Product kind={kind} tint={kind === 'tee' ? tint : 'white'} x={61} y={8} h={56} name={name} />
            <text x="114" y="43" fontSize="21" className={s.head}>
              {kind === 'tee' ? 'Tee' : kind === 'mug' ? 'Mug' : 'Tote'}
            </text>
            <text x="276" y="43" textAnchor="end" fontSize="20" className={s.plain}>
              ${PRICES[kind]}
            </text>
          </g>
        </g>
      ))}
      <text x="24" y="340" fontSize="17" className={s.plain}>
        {left > 0 ? `$${left} away from free delivery` : 'Delivery is on us'}
      </text>
      <rect x="24" y="350" width="252" height="10" fill="#e4e1d9" />
      <rect x="24" y="350" width="252" height="10" fill="#ffc900" className={s.fill} style={{ transform: `scaleX(${Math.min(1, total / freeFrom)})` }} />
      <Button x={24} y={374} w={252} h={50} label={`Pay $${total}`} />
    </>
  );
};

/** The till receipt, 230 wide. */
export const Receipt: React.FC<{ kinds: Kind[]; name: string; paid: string }> = ({ kinds, name, paid }) => {
  const total = kinds.reduce((sum, kind) => sum + PRICES[kind], 0);
  const h = 214 + kinds.length * 30;
  const teeth = 'l-11.5 11.5l-11.5 -11.5'.repeat(10);
  return (
    <>
      <path d={`M0 0H230V${h}${teeth}Z`} fill="#ffffff" />
      <Brand x={115} y={46} width={196} size={26} name={name} anchor="middle" />
      <path d="M18 66H212" className={s.dashes} />
      {kinds.map((kind, i) => (
        <g key={kind} fontSize="18" className={s.plain}>
          <text x="18" y={96 + i * 30}>
            {kind === 'tee' ? 'Tee' : kind === 'mug' ? 'Mug' : 'Tote'}
          </text>
          <text x="212" y={96 + i * 30} textAnchor="end">
            ${PRICES[kind]}
          </text>
        </g>
      ))}
      <path d={`M18 ${84 + kinds.length * 30}H212`} className={s.dashes} />
      <g fontSize="30" className={s.head}>
        <text x="18" y={124 + kinds.length * 30}>
          Total
        </text>
        <text x="212" y={124 + kinds.length * 30} textAnchor="end">
          ${total}
        </text>
      </g>
      <text x="18" y={152 + kinds.length * 30} fontSize="17" className={s.plain}>
        Paid
      </text>
      <text x="212" y={152 + kinds.length * 30} fontSize="17" textAnchor="end" className={s.plain}>
        {paid}
      </text>
      <text x="115" y={190 + kinds.length * 30} fontSize="17" textAnchor="middle" className={s.head}>
        Thank you!
      </text>
    </>
  );
};
