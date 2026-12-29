import React from 'react';
import { NAMES, PRICE, SOURCES, STAGES, type Source, type Stage, type Who } from './content';
import s from './Crm.module.css';

/* The parts every scene is made of. Everything is drawn on a 600 by 440 board. */

export const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

export const INK = '#080908';
export const WHITE = '#ffffff';
export const GOLD = '#ffc900';
/** Quiet surfaces inside the app, and its hairlines. */
export const MIST = '#f1efea';
export const LINE = '#e4e1d9';

/* ---- People and doors ---- */

/**
 * A cut-out photo in a `w` by `h` frame. Every photo is 600 by 456 with the head in the
 * same place, so `span` (how much of its height shows) works for all of them.
 */
export const Photo: React.FC<{ who: Who; x?: number; y?: number; w: number; h?: number; bg?: string; span?: number }> = ({
  who,
  x = 0,
  y = 0,
  w,
  h = w,
  bg = LINE,
  span = 345,
}) => {
  const wide = (span * w) / h;
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`${300 - wide / 2} ${Math.min(24, 456 - span)} ${wide} ${span}`}>
      <rect x={300 - wide / 2} y="-300" width={wide} height="900" fill={bg} />
      <image href={`/images/crm/${who}.webp`} width="600" height="456" />
    </svg>
  );
};

/** The finished job: a yellow door, 520 by 640, filling a `w` by `h` frame. */
export const DoorPhoto: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <svg x={x} y={y} width={w} height={h} viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice">
    <image href="/images/crm/door.webp" width="520" height="640" />
  </svg>
);

/** A drawn front door, 100 by 140 at `w` 100. */
export const Door: React.FC<{ x: number; y: number; w: number; fill: string; lines: string; className?: string }> = ({ x, y, w, fill, lines, className }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 100})`}>
    <rect width="100" height="140" fill={fill} />
    <g className={className}>
      <g fill="none" stroke={lines} strokeWidth="4">
        <rect x="14" y="14" width="30" height="46" />
        <rect x="56" y="14" width="30" height="46" />
        <rect x="14" y="88" width="72" height="38" />
      </g>
      <circle cx="86" cy="74" r="5" fill={lines} />
    </g>
  </g>
);

/* ---- Small parts ---- */

/** Line icons, drawn around their middle in a 24 by 24 box. */
export const ICONS = {
  people: 'M-3 -1a4.5 4.5 0 1 0 -0.01 0M-11 10q0 -8 8 -8t8 8M4 -9.5a4.5 4.5 0 0 1 0 8.5M7.5 2.5q4 2 4 7.5',
  person: 'M-10 -8H10V8H-10zM-4 -0.5a2.5 2.5 0 1 0 -0.01 0M-7.5 5q3.5 -4 7 0M3 -3H7M3 1.5H7',
  board: 'M-10 -9H-4V9H-10zM-3 -9H3V3H-3zM4 -9H10V6H4z',
  chat: 'M-10 -8H10V5H0L-5 10V5H-10z',
  chart: 'M-10 10H10M-7 7V0M0 7V-9M7 7V-4',
  website: 'M-10 -8H10V8H-10zM-10 -3.5H10',
  ad: 'M-9 -3H-3L7 -8V8L-3 3H-9zM-6 3V8',
  email: 'M-10 -7.5H10V7.5H-10zM-10 -7.5L0 1.5L10 -7.5',
  phone: 'M-6 -10H6V10H-6zM-1.5 6.5H1.5',
  pin: 'M0 10Q-8 1 -8 -3a8 8 0 0 1 16 0Q8 1 0 10zM0 -0.5a2.5 2.5 0 1 0 -0.01 0',
  brush: 'M-9 -9H7V-3H-9zM7 -6H10V1H0V4M-2 4H2V10H-2z',
  clock: 'M0 -10a10 10 0 1 0 0.01 0M0 -5.5V0H4.5',
  send: 'M-10 -8L10 0L-10 8L-6 0zM-6 0H3',
  tick: 'M-6 0L-2 4.5L6.5 -5',
} as const;
export type Icon = keyof typeof ICONS;

export const IconMark: React.FC<{ icon: Icon; x: number; y: number; scale?: number; stroke?: string }> = ({ icon, x, y, scale = 1, stroke = INK }) => (
  <path d={ICONS[icon]} transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
);

/** An icon on a square, `size` wide. */
export const Tile: React.FC<{ icon: Icon; x: number; y: number; size: number; bg?: string; stroke?: string }> = ({ icon, x, y, size, bg = GOLD, stroke }) => (
  <>
    <rect x={x} y={y} width={size} height={size} fill={bg} />
    <IconMark icon={icon} x={x + size / 2} y={y + size / 2} scale={size / 42} stroke={stroke} />
  </>
);

export const Button: React.FC<{ x: number; y: number; w: number; h?: number; label: string; gold?: boolean }> = ({ x, y, w, h = 40, label, gold = false }) => (
  <g className={s.button} data-gold={gold}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} />
    <text x={x + w / 2} y={y + h * 0.5 + 6} textAnchor="middle" fontSize="17">
      {label}
    </text>
  </g>
);

/** The business's name, shrunk to fit `width`. */
export const Brand: React.FC<{ x: number; y: number; width: number; size: number; name: string; anchor?: 'start' | 'middle' | 'end'; fill?: string }> = ({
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

export const Tick: React.FC<{ x: number; y: number; r: number; className?: string; bg?: string; fg?: string }> = ({ x, y, r, className, bg = GOLD, fg = INK }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={className}>
      <circle r={r} fill={bg} />
      <path d={`M${-r * 0.42} 0l${r * 0.32} ${r * 0.34} ${r * 0.54} ${-r * 0.62}`} fill="none" stroke={fg} strokeWidth={r * 0.24} />
    </g>
  </g>
);

/* ---- The app ---- */

const MENU: { id: Page; icon: Icon }[] = [
  { id: 'people', icon: 'people' },
  { id: 'person', icon: 'person' },
  { id: 'jobs', icon: 'board' },
  { id: 'messages', icon: 'chat' },
  { id: 'numbers', icon: 'chart' },
];
type Page = 'people' | 'person' | 'jobs' | 'messages' | 'numbers';

/** The CRM's window: a menu down the side, a title on top, and whatever page is open. */
export const App: React.FC<{
  x?: number;
  w?: number;
  /** The menu is yellow on the black stage, and black on the yellow one. */
  menu: 'gold' | 'ink';
  page: Page;
  title: string;
  name: string;
  /** Sits at the right of the title bar in place of the business's name. */
  aside?: React.ReactNode;
  children: React.ReactNode;
}> = ({ x = 0, w = 600, menu, page, title, name, aside, children }) => {
  const [bg, fg] = menu === 'gold' ? [GOLD, INK] : [INK, WHITE];
  return (
    <svg x={x} y="10" width={w} height="420" viewBox={`0 0 ${w} 420`}>
      <rect width={w} height="420" fill={WHITE} />
      <rect width="48" height="420" fill={bg} />
      <text x="24" y="36" textAnchor="middle" fontSize="26" fill={fg} className={s.head}>
        {Array.from(name)[0]?.toUpperCase()}
      </text>
      {MENU.map(({ id, icon }, i) => (
        <g key={id}>
          {id === page && <rect x="7" y={64 + i * 46} width="34" height="34" fill={menu === 'gold' ? INK : GOLD} />}
          <IconMark icon={icon} x={24} y={81 + i * 46} scale={0.85} stroke={id === page ? (menu === 'gold' ? WHITE : INK) : fg} />
        </g>
      ))}
      <text x="64" y="36" fontSize="25" className={s.head}>
        {title}
      </text>
      {aside ?? <Brand x={w - 16} y={34} width={210} size={17} name={name} anchor="end" />}
      <path d={`M48 53H${w}`} stroke={LINE} strokeWidth="2" />
      {children}
    </svg>
  );
};

/** How many, on a yellow square at the end of the title bar. */
export const Count: React.FC<{ x: number; n: number; className?: string }> = ({ x, n, className }) => (
  <g className={className}>
    <rect x={x} y="13" width="30" height="28" fill={GOLD} />
    <text x={x + 15} y="33.5" textAnchor="middle" fontSize="18" className={s.head}>
      {n}
    </text>
  </g>
);

/** One line of the people page, 290 by 70. */
export const PersonRow: React.FC<{ who: Who; line: string; source?: Source; when?: string; on?: boolean; children?: React.ReactNode }> = ({ who, line, source, when, on = false, children }) => (
  <>
    <rect width="290" height="70" fill={on ? GOLD : WHITE} />
    {!on && <path d="M0 71.5H290" stroke={LINE} strokeWidth="1.5" />}
    <Photo who={who} x={10} y={9} w={52} bg={on ? WHITE : LINE} />
    <text x="74" y="32" fontSize="20" className={s.head}>
      {NAMES[who]}
    </text>
    {source && <IconMark icon={source} x={82} y={48} scale={0.72} />}
    <text x={source ? 96 : 74} y="53.5" fontSize="15.5" className={s.plain}>
      {line}
    </text>
    {when && (
      <text x="278" y="31" textAnchor="end" fontSize="14.5" className={on ? s.head : s.soft}>
        {when}
      </text>
    )}
    {children}
  </>
);

export const fromOf = (source: Source) => SOURCES.find((o) => o.id === source)!.from;

/* ---- The jobs page ---- */

const COLUMN = 136;
const CARD = 77;
const JOBS: Record<Stage, { who: Who; job: string; price: number }[]> = {
  new: [
    { who: 'tom', job: 'Garage door', price: 260 },
    { who: 'nina', job: 'Two doors', price: 340 },
  ],
  quoted: [
    { who: 'priya', job: 'Back door', price: 160 },
    { who: 'leo', job: 'Shop front', price: 620 },
  ],
  booked: [
    { who: 'kofi', job: 'Front door', price: 180 },
    { who: 'june', job: 'Garden gate', price: 120 },
    { who: 'sam', job: 'Two doors', price: 340 },
  ],
  done: [
    { who: 'omar', job: 'Front door', price: 180 },
    { who: 'ines', job: 'Whole porch', price: 540 },
  ],
};
const MAYA_SAYS: Record<Stage, string> = { new: 'Just asked', quoted: 'Price sent', booked: 'This Friday', done: 'Painted!' };

export const JobCard: React.FC<{ who: Who; job: string; price: number; on?: boolean }> = ({ who, job, price, on = false }) => (
  <>
    <rect width="120" height="74" fill={on ? GOLD : WHITE} />
    <Photo who={who} x={7} y={7} w={40} bg={on ? WHITE : LINE} />
    <text x="54" y="25" fontSize="18" className={s.head}>
      {NAMES[who]}
    </text>
    <text x="54" y="43" fontSize="15" className={s.plain}>
      ${price}
    </text>
    <text x="8" y="64.5" fontSize="14.5" className={on ? s.head : s.soft}>
      {job}
    </text>
  </>
);

/** Every job, with Maya's card wherever `stage` puts it. The others make room. */
export const JobsPage: React.FC<{ stage: Stage; onStage?: (stage: Stage) => void }> = ({ stage, onStage }) => {
  const at = STAGES.findIndex((l) => l.id === stage);
  return (
    <>
      {STAGES.map(({ id, label }, i) => {
        const jobs = JOBS[id];
        const here = i === at;
        const total = jobs.reduce((sum, { price }) => sum + price, here ? PRICE : 0);
        return (
          <g key={id} transform={`translate(${58 + i * COLUMN} 62)`} className={onStage && s.column} onClick={() => onStage?.(id)}>
            <rect width="130" height="350" fill={MIST} />
            <rect width="130" height="4" fill={here ? GOLD : '#d3cfc6'} className={s.tint} />
            <text x="8" y="28" fontSize="18" className={s.head}>
              {label}
            </text>
            <text x="122" y="27" textAnchor="end" fontSize="14.5" className={s.soft}>
              ${total.toLocaleString('en-US')}
            </text>
            {jobs.map((job, n) => (
              <g key={job.who} className={s.moving} style={{ transform: `translate(5px, ${40 + (n + (here ? 1 : 0)) * CARD}px)` }}>
                <JobCard {...job} />
              </g>
            ))}
          </g>
        );
      })}
      <g className={s.moving} style={{ transform: `translate(${63 + at * COLUMN}px, 102px)`, pointerEvents: 'none' }}>
        <g key={stage} className={s.lift}>
          <JobCard who="maya" job={MAYA_SAYS[stage]} price={PRICE} on />
          {stage === 'done' && <Tick x={106} y={58} r={10} className={s.stamp} bg={INK} fg={WHITE} />}
        </g>
      </g>
    </>
  );
};
