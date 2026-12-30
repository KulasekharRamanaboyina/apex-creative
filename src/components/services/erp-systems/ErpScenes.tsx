'use client';

import React, { useId } from 'react';
import { AppBoard as Board, Brand, Button, GOLD, INK, IconMark, LINE, MIST, Tick, WHITE, delay, vars } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { ITEMS, LEFT, ORDERED, PRICE, PRODUCTS, SUPPLIERS, WANTED, type Delivery, type Item, type Money, type Role, type Sale, type Supply, type Week } from './content';
import { Card, Cut, Face, Load, RATIO, Rule, Screen, Shot, type Person, type Thing } from './Pieces';
import s from './Erp.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
  name: string;
}

const dollars = (n: number) => `$${n.toLocaleString('en-US')}`;

/* ---- Sales: a quote, an order, a delivery ---- */

const TOTAL = WANTED * PRICE;

export const SalesScene: React.FC<SceneProps & { sale: Sale }> = ({ name, sale, ...scene }) => (
  <Board {...scene} play="">
    <Screen tab="Sales" tone="gold" name={name}>
      <rect y="50" width="244" height="370" fill={GOLD} />
      <rect x="244" y="50" width="356" height="370" fill={MIST} />
      <Cut thing="pack" x={122} y={190} w={234} h={200} grey />
      <rect y="334" width="244" height="86" fill={INK} />
      <Face who="customer" x={0} y={334} w={86} bg={WHITE} />
      <text x="100" y="373" fontSize="20" fill={WHITE} className={k.head}>
        Corner Shop
      </text>
      <text x="100" y="397" fontSize="17" fill={WHITE} className={k.plain}>
        {WANTED} backpacks
      </text>
      <g key={sale}>
        {sale === 'quote' && (
          <g className={k.arrive}>
            <rect x="262" y="68" width="320" height="334" fill={WHITE} />
            <text x="282" y="112" fontSize="31" className={k.head}>
              Quote
            </text>
            <text x="562" y="110" textAnchor="end" fontSize="17" className={k.soft}>
              For Asha
            </text>
            {[
              [`${WANTED} backpacks`, dollars(TOTAL)],
              ['Delivery', 'Free'],
            ].map(([what, sum], i) => (
              <g key={what}>
                <Rule d={`M282 ${130 + i * 44}H562`} />
                <text x="282" y={159 + i * 44} fontSize="18" className={k.plain}>
                  {what}
                </text>
                <text x="562" y={159 + i * 44} textAnchor="end" fontSize="18" className={k.plain}>
                  {sum}
                </text>
              </g>
            ))}
            <path d="M282 218H562" stroke={INK} strokeWidth="3" />
            <text x="282" y="272" fontSize="52" className={k.head}>
              {dollars(TOTAL)}
            </text>
            <text x="282" y="300" fontSize="17" className={k.plain}>
              Good until Friday
            </text>
            <Button x={282} y={328} w={280} h={52} label="Send to Asha" />
          </g>
        )}
        {sale === 'order' &&
          [
            { what: 'Inventory', value: `Only ${LEFT} left`, bg: INK, art: <Cut thing="pack" x={83} y={53} w={132} h={88} /> },
            { what: 'Procurement', value: 'Buy more', bg: INK, art: <Shot photo="racks" x={0} y={0} w={166} h={104} /> },
            { what: 'Production', value: 'Today', bg: LINE, art: <Face who="maker" x={0} y={0} w={166} h={104} bg="none" span={330} /> },
            {
              what: 'Finance',
              value: dollars(TOTAL),
              bg: LINE,
              art: (
                <>
                  <rect x="38" y="14" width="90" height="90" fill={WHITE} />
                  <text x="48" y="36" fontSize="15" className={k.head}>
                    Invoice
                  </text>
                  <path d="M48 50H118M48 62H104M48 74H112" stroke={LINE} strokeWidth="5" />
                  <rect x="48" y="86" width="70" height="9" fill={GOLD} />
                </>
              ),
            },
          ].map(({ what, value, bg, art }, i) => (
            <g key={what} transform={`translate(${254 + (i % 2) * 172} ${60 + Math.floor(i / 2) * 178})`}>
              <g className={k.dealt} style={delay(0.15 + i * 0.15)}>
                <rect width="166" height="172" fill={WHITE} />
                <rect width="166" height="104" fill={bg} />
                {art}
                <text x="12" y="128" fontSize="16" className={k.plain}>
                  {what}
                </text>
                <text x="12" y="155" fontSize="21" className={k.head}>
                  {value}
                </text>
                <Tick x={148} y={18} r={11} className={k.popped} />
              </g>
            </g>
          ))}
        {sale === 'delivered' && (
          <>
            <rect x="254" y="60" width="338" height="184" fill={INK} />
            <g className={s.van}>
              <Cut thing="van" x={423} y={152} w={264} h={164} />
            </g>
            {[
              ['Delivered', 'Friday, 10 am'],
              ['Invoice sent', dollars(TOTAL)],
            ].map(([what, value], i) => (
              <g key={what} className={k.dealt} style={delay(0.6 + i * 0.2)}>
                <rect x="254" y={252 + i * 83} width="338" height="76" fill={WHITE} />
                <Tick x={286} y={290 + i * 83} r={15} />
                <text x="316" y={283 + i * 83} fontSize="17" className={k.plain}>
                  {what}
                </text>
                <text x="316" y={309 + i * 83} fontSize="23" className={k.head}>
                  {value}
                </text>
              </g>
            ))}
          </>
        )}
      </g>
    </Screen>
  </Board>
);

/* ---- Inventory: what is on which shelf, and how long it lasts ---- */

export const InventoryScene: React.FC<SceneProps & { item: Item }> = ({ name, item, ...scene }) => (
  <Board {...scene} play="">
    <Screen tab="Inventory" tone="ink" name={name}>
      {/* The rack: one shelf for each product, and the chosen one lights up */}
      <rect y="50" width="262" height="370" fill={INK} />
      {ITEMS.map(({ id, shelf, boxes }, row) => {
        const floor = 135 + row * 90;
        const chosen = id === item;
        return (
          <g key={id}>
            {[true, false].map((grey) => (
              <g key={String(grey)} className={s.shown} style={{ opacity: grey === chosen ? 0 : 1 }}>
                {Array.from({ length: boxes }, (_, i) => (
                  <Cut key={i} thing="box" x={70 + (i % 6) * 31} y={floor - 14 - Math.floor(i / 6) * 28} h={28} grey={grey} />
                ))}
              </g>
            ))}
            <rect x="14" y={floor} width="234" height="6" fill={chosen ? GOLD : '#8d897f'} className={k.tint} />
            <rect x="22" y={floor - 38} width="28" height="30" fill={chosen ? GOLD : WHITE} className={k.tint} />
            <text x="36" y={floor - 16} textAnchor="middle" fontSize="20" className={k.head}>
              {shelf.at(-1)}
            </text>
          </g>
        );
      })}
      <path d="M14 66V420M248 66V420" stroke="#8d897f" strokeWidth="6" />
      {ITEMS.map(({ id, label, count, lasts }, i) => (
        <g key={id} transform={`translate(262 ${50 + i * 73})`}>
          <rect width="338" height="73" fill={id === item ? GOLD : WHITE} className={k.tint} />
          <Rule d="M0 73H338" />
          <rect x="10" y="8" width="76" height="57" fill={WHITE} />
          <Cut thing={id} x={48} y={36.5} w={72} h={51} />
          <text x="98" y="35" fontSize="21" className={k.head}>
            {label}
          </text>
          <text x="98" y="57" fontSize="16" className={k.plain}>
            {lasts}
          </text>
          <text x="320" y="48" textAnchor="end" fontSize="32" className={k.head}>
            {count}
          </text>
        </g>
      ))}
      <rect x="262" y="342" width="338" height="78" fill={MIST} />
      <IconMark icon="send" x={296} y={381} scale={1.3} />
      <text x="326" y="376" fontSize="21" className={k.head}>
        Backpacks are low
      </text>
      <text x="326" y="401" fontSize="17" className={k.plain}>
        Procurement knows
      </text>
    </Screen>
  </Board>
);

/* ---- Procurement: pick a supplier, get a yes, count it in ---- */

const APPROVERS: { who: Person; name: string; did: string }[] = [
  { who: 'office', name: 'Meena', did: 'Asked for it' },
  { who: 'owner', name: 'Ravi', did: 'Said yes' },
];

export const ProcurementScene: React.FC<SceneProps & { supply: Supply }> = ({ name, supply, ...scene }) => {
  const best = SUPPLIERS[0];
  const dusk = useId();
  return (
    <Board {...scene} play={supply}>
      <Screen tab="Procurement" tone="gold" name={name}>
        {supply === 'compare' && (
          <>
            <Cut thing="pack" x={50} y={85} w={74} h={56} />
            <text x="98" y="94" fontSize="25" className={k.head}>
              We need {ORDERED} backpacks
            </text>
            {SUPPLIERS.map(({ name: supplier, price, days, verdict }, i) => {
              const chosen = i === 0;
              return (
                <g key={supplier} transform={`translate(14 ${118 + i * 98})`}>
                  <g className={k.dealt} style={delay(0.1 + i * 0.12)}>
                    <rect width="572" height="92" fill={chosen ? GOLD : MIST} />
                    <text x="16" y="37" fontSize="21" className={k.head}>
                      {supplier}
                    </text>
                    <g className={k.popped} style={delay(0.9 + i * 0.1)}>
                      <rect x="16" y="49" width="112" height="30" fill={chosen ? INK : WHITE} />
                      <text x="72" y="70" textAnchor="middle" fontSize="16" fill={chosen ? WHITE : INK} className={chosen ? k.head : k.plain}>
                        {verdict}
                      </text>
                    </g>
                    {/* The van is as far from the door as its days */}
                    <path d="M166 62H424" stroke={INK} strokeWidth="3" strokeDasharray="2 6" />
                    <path d="M166 20V64" stroke={INK} strokeWidth="5" />
                    <g className={s.van}>
                      <Cut thing="van" x={218 + (days - 2) * 13} y={36} w={88} h={56} />
                    </g>
                    <text x="166" y="83" fontSize="16" className={k.plain}>
                      Here in {days} days
                    </text>
                    <text x="556" y="59" textAnchor="end" fontSize="35" className={k.head}>
                      {dollars(price)}
                    </text>
                  </g>
                </g>
              );
            })}
          </>
        )}
        {supply === 'approve' && (
          <>
            <rect y="50" width="290" height="370" fill={MIST} />
            <g className={k.arrive}>
              <rect x="20" y="70" width="250" height="330" fill={WHITE} />
              <text x="38" y="106" fontSize="23" className={k.head}>
                Purchase order
              </text>
              <Rule d="M38 122H252" />
              <Cut thing="pack" x={112} y={181} w={156} h={98} />
              {/* Lands when Ravi says yes */}
              <g transform="rotate(-9 198 152)">
                <g className={k.popped} style={delay(1)}>
                  <rect x="136" y="134" width="126" height="36" fill={INK} />
                  <text x="199" y="159" textAnchor="middle" fontSize="20" fill={GOLD} className={k.head}>
                    Approved
                  </text>
                </g>
              </g>
              <text x="38" y="266" fontSize="25" className={k.head}>
                {ORDERED} backpacks
              </text>
              <text x="38" y="292" fontSize="18" className={k.plain}>
                From {best.name}
              </text>
              <path d="M38 314H252" stroke={INK} strokeWidth="3" />
              <text x="38" y="364" fontSize="44" className={k.head}>
                {dollars(best.price)}
              </text>
            </g>
            {APPROVERS.map(({ who, name: person, did }, i) => (
              <g key={person} transform={`translate(300 ${60 + i * 122})`}>
                <g className={k.dealt} style={delay(0.3 + i * 0.35)}>
                  <rect width="290" height="114" fill={i ? GOLD : MIST} />
                  <Face who={who} x={0} y={0} w={106} h={114} bg={i ? WHITE : LINE} />
                  <text x="122" y="52" fontSize="25" className={k.head}>
                    {person}
                  </text>
                  <text x="122" y="79" fontSize="18" className={k.plain}>
                    {did}
                  </text>
                  <Tick x={260} y={57} r={16} bg={INK} fg={WHITE} className={k.stamp} />
                </g>
              </g>
            ))}
            <g className={k.dealt} style={delay(1.1)}>
              <rect x="300" y="304" width="290" height="106" fill={INK} />
              <IconMark icon="send" x={336} y={357} scale={1.5} stroke={GOLD} />
              <text x="370" y="351" fontSize="24" fill={WHITE} className={k.head}>
                Order sent
              </text>
              <text x="370" y="378" fontSize="18" fill={WHITE} className={k.plain}>
                Here on Tuesday
              </text>
            </g>
          </>
        )}
        {supply === 'arrive' && (
          <>
            <linearGradient id={dusk} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0.2" stopColor={INK} stopOpacity="0" />
              <stop offset="0.55" stopColor={INK} />
            </linearGradient>
            <Shot photo="floor" x={0} y={50} w={350} h={272} />
            <rect y="50" width="350" height="370" fill={`url(#${dusk})`} />
            <rect y="404" width="350" height="16" fill="#2b2d2a" />
            <g className={s.rolls}>
              <Load x={18} y={404} w={256} />
            </g>
            <text x="334" y="222" textAnchor="end" fontSize="60" fill={GOLD} className={`${k.head} ${k.number}`} style={delay(1.1)}>
              {LEFT + ORDERED}
            </text>
            <text x="334" y="247" textAnchor="end" fontSize="19" fill={WHITE} className={k.plain}>
              in stock
            </text>
            {[
              ['Counted in', `${ORDERED} bags`],
              ['Put away', 'Shelf B'],
              ['Bill to pay', dollars(best.price)],
            ].map(([what, value], i) => (
              <g key={what} className={k.dealt} style={delay(0.9 + i * 0.15)}>
                <rect x="360" y={60 + i * 119} width="230" height="111" fill={i ? MIST : GOLD} />
                <Tick x={394} y={116 + i * 119} r={16} bg={INK} fg={WHITE} />
                <text x="426" y={108 + i * 119} fontSize="17" className={k.plain}>
                  {what}
                </text>
                <text x="426" y={136 + i * 119} fontSize="24" className={k.head}>
                  {value}
                </text>
              </g>
            ))}
          </>
        )}
      </Screen>
    </Board>
  );
};

/* ---- Production: the week makes room by itself ---- */

type Job = 'gifts' | 'lamps' | 'asha' | 'kettles' | 'van' | 'rush';
const JOBS: Record<Job, { label: string; thing: Thing; days: number }> = {
  gifts: { label: '200 gift sets', thing: 'box', days: 3 },
  lamps: { label: 'Lamps', thing: 'lamp', days: 2 },
  asha: { label: 'Asha', thing: 'pack', days: 1 },
  kettles: { label: 'Kettles', thing: 'kettle', days: 2 },
  van: { label: 'Deliver', thing: 'van', days: 2 },
  rush: { label: 'Rush', thing: 'phones', days: 1 },
};
const CREW: { name: string; who: Person }[] = [
  { name: 'Arjun', who: 'maker' },
  { name: 'Meena', who: 'office' },
  { name: 'Ravi', who: 'owner' },
];
/** Whose row each job is in, and the day it starts. */
const PLAN: Record<Week, Record<Job, [number, number]>> = {
  normal: { gifts: [0, 0], lamps: [0, 3], asha: [1, 0], kettles: [1, 1], van: [2, 3], rush: [1, 0] },
  rush: { gifts: [0, 0], lamps: [0, 3], asha: [1, 1], kettles: [1, 2], van: [2, 3], rush: [1, 0] },
  off: { gifts: [0, 0], lamps: [0, 3], asha: [2, 0], kettles: [2, 1], van: [2, 3], rush: [1, 0] },
};
const VERDICT: Record<Week, string> = {
  normal: 'All done by Friday',
  rush: 'Squeezed in, still done by Friday',
  off: 'Ravi steps in, still done by Friday',
};
const DAY = 97;
const ROW = 92;

export const ProductionScene: React.FC<SceneProps & { week: Week }> = ({ name, week, ...scene }) => (
  <Board {...scene} play="">
    <Screen tab="Production" tone="ink" name={name}>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
        <g key={day}>
          <text x={110 + DAY * (i + 0.5)} y="76" textAnchor="middle" fontSize="17" className={k.head}>
            {day}
          </text>
          <Rule d={`M${110 + DAY * i} 60V362`} />
        </g>
      ))}
      {CREW.map(({ name: person, who }, i) => (
        <g key={person} transform={`translate(0 ${86 + i * ROW})`}>
          <Rule d="M0 0H600" />
          <Face who={who} x={0} y={1} w={108} h={ROW - 28} bg={LINE} span={320} />
          <rect y={ROW - 27} width="108" height="26" fill={INK} />
          <text x="54" y={ROW - 8} textAnchor="middle" fontSize="16" fill={WHITE} className={k.head}>
            {person}
          </text>
        </g>
      ))}
      <g className={s.shown} style={{ opacity: week === 'off' ? 1 : 0 }}>
        <rect x="114" y={86 + ROW + 7} width={DAY * 5 - 12} height={ROW - 14} fill={INK} />
        <text x="349" y={86 + ROW * 1.5 + 8} textAnchor="middle" fontSize="23" fill={WHITE} className={k.head}>
          Meena is off hiking
        </text>
      </g>
      {(Object.keys(JOBS) as Job[]).map((id) => {
        const { label, thing, days } = JOBS[id];
        const [row, start] = PLAN[week][id];
        const w = days * DAY - 8;
        const wide = Math.min(72, 64 * RATIO[thing]);
        const gold = id === 'rush' || (week === 'off' && row === 2 && id !== 'van');
        return (
          <g key={id} className={k.moving} style={{ transform: `translate(${114 + start * DAY}px, ${93 + row * ROW}px)` }}>
            <g className={s.shown} style={{ opacity: id === 'rush' && week !== 'rush' ? 0 : 1 }}>
              <rect width={w} height={ROW - 14} fill={gold ? GOLD : MIST} className={k.tint} />
              {days === 1 ? (
                <>
                  <Cut thing={thing} x={w / 2} y={30} w={74} h={48} grey={gold && thing !== 'van'} />
                  <text x={w / 2} y="71" textAnchor="middle" fontSize="16" className={k.head}>
                    {label}
                  </text>
                </>
              ) : (
                <>
                  <Cut thing={thing} x={12 + wide / 2} y={39} w={72} h={64} grey={gold && thing !== 'van'} />
                  <text x={24 + wide} y="46" fontSize="20" className={k.head}>
                    {label}
                  </text>
                </>
              )}
            </g>
          </g>
        );
      })}
      <rect y="362" width="600" height="58" fill={INK} />
      <Tick x={34} y={391} r={14} />
      <text key={week} x="60" y="398" fontSize="21" fill={WHITE} className={`${k.head} ${k.number}`} style={delay(0.7)}>
        {VERDICT[week]}
      </text>
    </Screen>
  </Board>
);

/* ---- Finance: money in, money out, and what is left ---- */

const INVOICES = [
  { to: 'Corner Shop', sum: TOTAL, note: 'Due on Friday', paid: false },
  { to: 'The Hotel', sum: 420, note: 'Paid', paid: true },
  { to: 'Beach Hut', sum: 1180, note: 'Paid', paid: true },
];
const BILLS: { to: string; sum: number; note: string; art: React.ReactNode }[] = [
  { to: 'Bag Works', sum: SUPPLIERS[0].price, note: `${ORDERED} bags`, art: <Cut thing="pack" x={50} y={45} w={84} h={60} /> },
  { to: 'Van hire', sum: 120, note: 'This week', art: <Cut thing="van" x={50} y={45} w={78} h={60} /> },
  { to: 'Box Shop', sum: 84, note: '300 boxes', art: <Cut thing="box" x={50} y={45} w={64} h={60} /> },
];
const sumOf = (list: { sum: number }[]) => list.reduce((all, { sum }) => all + sum, 0);
const OWED = sumOf(INVOICES.filter(({ paid }) => !paid));
const PAID = sumOf(INVOICES.filter(({ paid }) => paid));

/** The big number on the left, with a few lines underneath. */
const Total: React.FC<{ sum: number; label: string }> = ({ sum, label }) => (
  <>
    <rect y="50" width="250" height="370" fill={INK} />
    <text x="20" y="112" fontSize="50" fill={GOLD} className={`${k.head} ${k.number}`} style={delay(0.1)}>
      {dollars(sum)}
    </text>
    <text x="21" y="140" fontSize="19" fill={WHITE} className={k.plain}>
      {label}
    </text>
  </>
);

/** How much of each product is yellow is how much of its price is profit. */
const PROFIT_TALL = 212;

export const FinanceScene: React.FC<SceneProps & { money: Money }> = ({ name, money, ...scene }) => {
  const id = useId();
  return (
    <Board {...scene} play={money}>
      <Screen tab="Finance" tone="gold" name={name}>
        {money === 'in' && (
          <>
            <Total sum={OWED} label="still to come in" />
            <Face who="customer" x={0} y={164} w={250} h={186} bg="none" span={400} />
            <g className={k.popped} style={delay(0.9)}>
              <rect x="20" y="350" width="210" height="50" fill={GOLD} />
              <IconMark icon="send" x={46} y={375} />
              <text x="68" y="382" fontSize="19" className={k.head}>
                Reminder sent
              </text>
            </g>
            {INVOICES.map(({ to, sum, note, paid }, i) => (
              <g key={to} transform={`translate(250 ${50 + i * 123.4})`}>
                <g className={k.dealt} style={delay(0.25 + i * 0.12)}>
                  <rect width="350" height="124" fill={paid ? WHITE : GOLD} />
                  <Rule d="M0 123H350" />
                  {paid ? <Tick x={38} y={62} r={16} bg={INK} fg={WHITE} /> : <IconMark icon="clock" x={38} y={62} scale={1.5} />}
                  <text x="70" y="56" fontSize="22" className={k.head}>
                    {to}
                  </text>
                  <text x="70" y="82" fontSize="17" className={k.plain}>
                    {note}
                  </text>
                  <text x="330" y="71" textAnchor="end" fontSize="27" className={k.head}>
                    {dollars(sum)}
                  </text>
                </g>
              </g>
            ))}
          </>
        )}
        {money === 'out' && (
          <>
            <Total sum={sumOf(BILLS)} label="to pay this week" />
            <Face who="office" x={0} y={164} w={250} h={186} bg="none" span={400} />
            <g className={k.dealt} style={delay(0.7)}>
              <rect y="350" width="250" height="70" fill={INK} />
              <Button x={20} y={358} w={210} h={48} label="Pay them all" gold />
            </g>
            {BILLS.map(({ to, sum, note, art }, i) => (
              <g key={to} transform={`translate(250 ${50 + i * 123.4})`}>
                <g className={k.dealt} style={delay(0.25 + i * 0.12)}>
                  <Rule d="M0 123H350" />
                  <g transform="translate(14 17)">
                    <rect width="100" height="90" fill={MIST} />
                    {art}
                  </g>
                  <text x="124" y="56" fontSize="20" className={k.head}>
                    {to}
                  </text>
                  <text x="124" y="82" fontSize="17" className={k.plain}>
                    {note}
                  </text>
                  <text x="338" y="71" textAnchor="end" fontSize="23" className={k.head}>
                    {dollars(sum)}
                  </text>
                </g>
              </g>
            ))}
          </>
        )}
        {money === 'profit' && (
          <>
            <rect y="50" width="600" height="370" fill={INK} />
            {PRODUCTS.map(({ id: product, label, price, profit }, i) => {
              const tall = product === 'pack' ? 176 / 1.562 : product === 'phones' ? 176 / 0.933 : PROFIT_TALL;
              const top = 74 + (PROFIT_TALL - tall) / 2;
              const yours = (profit / price) * tall;
              return (
                <g key={product} transform={`translate(${i * 200} 0)`}>
                  {i > 0 && <path d="M0 70V400" stroke="#3a3b38" strokeWidth="2" />}
                  {[true, false].map((mine) => (
                    <g key={String(mine)} className={s.slice} style={vars({ '--delay': `${0.2 + i * 0.1}s`, '--from': mine ? '10px' : '-6px' })}>
                      <clipPath id={`${id}-${i}-${mine}`}>
                        <rect y={mine ? 0 : top + yours + 2} width="200" height={mine ? top + yours - 2 : 300} />
                      </clipPath>
                      <g clipPath={`url(#${id}-${i}-${mine})`}>
                        <Cut thing={product} x={100} y={74 + PROFIT_TALL / 2} w={176} h={PROFIT_TALL} grey={!mine} />
                      </g>
                    </g>
                  ))}
                  <g className={k.dealt} style={delay(0.4 + i * 0.12)}>
                    <text x="100" y="342" textAnchor="middle" fontSize="42" fill={GOLD} className={k.head}>
                      {dollars(profit)}
                    </text>
                    <text x="100" y="369" textAnchor="middle" fontSize="18" fill={WHITE} className={k.plain}>
                      of {dollars(price)}
                    </text>
                    <text x="100" y="399" textAnchor="middle" fontSize="19" fill={WHITE} className={k.head}>
                      {label}
                    </text>
                  </g>
                </g>
              );
            })}
          </>
        )}
      </Screen>
    </Board>
  );
};

/* ---- Team: each person's own screen ---- */

const STAFF: Record<Role, { who: Person; name: string; sees: string; not: string }> = {
  floor: { who: 'maker', name: 'Arjun', sees: 'What to pick', not: 'Pay' },
  desk: { who: 'office', name: 'Meena', sees: 'Sales and bills', not: 'Pay' },
  road: { who: 'owner', name: 'Ravi', sees: 'Today’s stops', not: 'Bills' },
};

export const TeamScene: React.FC<SceneProps & { role: Role }> = ({ name, role, ...scene }) => {
  const { who, name: person, sees, not } = STAFF[role];
  return (
    <Board {...scene} play={role}>
      <g className={k.arrive}>
        <Face who={who} x={0} y={10} w={236} h={420} bg={LINE} span={456} />
        <rect y="374" width="236" height="56" fill={INK} />
        <text x="18" y="411" fontSize="27" fill={WHITE} className={k.head}>
          {person}
        </text>
      </g>
      <g className={k.dealt} style={delay(0.15)}>
        {role === 'floor' && (
          <>
            <rect x="250" y="10" width="350" height="350" rx="20" fill={INK} />
            <rect x="264" y="24" width="322" height="322" fill={WHITE} />
            <rect x="264" y="24" width="150" height="322" fill={INK} />
            <Brand x={278} y={56} width={122} size={18} name={name} fill={WHITE} />
            <Cut thing="pack" x={339} y={176} w={136} h={120} />
            <text x="339" y="296" textAnchor="middle" fontSize="30" fill={GOLD} className={k.head}>
              ×{WANTED}
            </text>
            <text x="430" y="62" fontSize="17" className={k.soft}>
              Pick next
            </text>
            <text x="430" y="92" fontSize="26" className={k.head}>
              For Asha
            </text>
            {['Shelf B', 'Scan it', 'Pack it', 'Label it'].map((label, i) => (
              <g key={label} className={k.dealt} style={delay(0.5 + i * 0.15)}>
                <Tick x={442} y={128 + i * 36} r={12} />
                <text x="464" y={134 + i * 36} fontSize="18" className={k.plain}>
                  {label}
                </text>
              </g>
            ))}
            <Button x={430} y={280} w={142} h={50} label="Done" gold />
          </>
        )}
        {role === 'desk' && (
          <>
            <rect x="262" y="14" width="326" height="316" rx="12" fill={INK} />
            <rect x="274" y="26" width="302" height="292" fill={WHITE} />
            <path d="M246 330H600V340Q600 352 588 352H258Q246 352 246 340Z" fill={INK} />
            <path d="M390 330H456V335H390Z" fill={WHITE} />
            <text x="292" y="62" fontSize="25" className={k.head}>
              Bills sent
            </text>
            <rect x="292" y="76" width="266" height="13" fill={LINE} />
            <rect x="292" y="76" width={(266 * PAID) / (PAID + OWED)} height="13" fill={GOLD} className={k.bar} style={delay(0.4)} />
            <text x="292" y="114" fontSize="17" className={k.plain}>
              {dollars(PAID)} of {dollars(PAID + OWED)} is in
            </text>
            {[
              { to: 'Beach Hut', sum: 1180, paid: true },
              { to: 'The Hotel', sum: 420, paid: true },
              { to: 'Corner Shop', sum: TOTAL, paid: false },
            ].map(({ to, sum, paid }, i) => (
              <g key={to} transform={`translate(274 ${134 + i * 61.4})`}>
                <g className={k.dealt} style={delay(0.35 + i * 0.12)}>
                  <rect width="302" height="61" fill={paid ? WHITE : GOLD} />
                  <Rule d="M0 0H302" />
                  <text x="18" y="27" fontSize="18" className={k.head}>
                    {to}
                  </text>
                  <text x="18" y="48" fontSize="16" className={k.plain}>
                    {paid ? 'Paid' : 'Due on Friday'}
                  </text>
                  <text x="284" y="39" textAnchor="end" fontSize="23" className={k.head}>
                    {dollars(sum)}
                  </text>
                </g>
              </g>
            ))}
          </>
        )}
        {role === 'road' && (
          <>
            <rect x="250" y="10" width="350" height="350" rx="20" fill={INK} />
            <rect x="264" y="24" width="322" height="322" fill={WHITE} />
            {/* The map, with the way round drawn in */}
            <svg x="264" y="24" width="168" height="322">
              <rect width="168" height="322" fill={LINE} />
              <path d="M-10 70L180 40M-10 160L180 130M-10 250L180 220M34 -10L62 340M112 -10L140 340M-10 330L90 230" stroke={WHITE} strokeWidth="11" fill="none" />
              <path d="M54 262L48 151L122 139L115 50" pathLength="1" stroke={INK} strokeWidth="6" fill="none" className={s.route} />
              {[
                [48, 151],
                [122, 139],
                [115, 50],
              ].map(([x, y], i) => (
                <g key={x} className={k.popped} style={delay(0.8 + i * 0.35)}>
                  <circle cx={x} cy={y} r="17" fill={i ? WHITE : GOLD} stroke={INK} strokeWidth="4" />
                  <text x={x} y={y + 6.5} textAnchor="middle" fontSize="18" className={k.head}>
                    {i + 1}
                  </text>
                </g>
              ))}
              <Cut thing="van" x={64} y={272} w={104} h={66} />
            </svg>
            <text x="446" y="64" fontSize="26" className={k.head}>
              3 stops
            </text>
            {[
              ['10 am', 'Gift Barn'],
              ['11 am', 'The Hotel'],
              ['2 pm', 'Corner Shop'],
            ].map(([time, place], i) => (
              <g key={place} transform={`translate(432 ${84 + i * 88})`}>
                <g className={k.dealt} style={delay(0.35 + i * 0.12)}>
                  <rect width="154" height="87" fill={i ? WHITE : GOLD} />
                  <Rule d="M0 0H154" />
                  <text x="14" y="38" fontSize="17" className={k.plain}>
                    {time}
                  </text>
                  <text x="14" y="63" fontSize="19" className={k.head}>
                    {place}
                  </text>
                </g>
              </g>
            ))}
          </>
        )}
      </g>
      {/* What they can and can't open */}
      <g className={k.dealt} style={delay(0.7)}>
        <rect x="250" y="374" width="350" height="56" fill={WHITE} />
        <Tick x={276} y={402} r={12} bg={INK} fg={WHITE} />
        <text x="297" y="408" fontSize="18" className={k.head}>
          {sees}
        </text>
        <Rule d="M476 374V430" />
        <g transform="translate(502 402)">
          <circle r="12" fill={LINE} />
          <path d="M-4.5 -4.5L4.5 4.5M4.5 -4.5L-4.5 4.5" stroke={INK} strokeWidth="3" />
        </g>
        <text x="523" y="408" fontSize="18" className={k.plain}>
          {not}
        </text>
      </g>
    </Board>
  );
};

/* ---- What you get ---- */

/** The first page in the morning. */
const Today: React.FC<{ name: string }> = ({ name }) => (
  <g className={k.arrive}>
    <Screen tab="Sales" tone="gold" name={name}>
      <Shot photo="racks" x={0} y={50} w={244} h={284} />
      <rect y="334" width="244" height="86" fill={INK} />
      <text x="18" y="370" fontSize="25" fill={WHITE} className={k.head}>
        Good morning
      </text>
      <text x="18" y="397" fontSize="17" fill={WHITE} className={k.plain}>
        Here’s your day
      </text>
      {[
        { number: '12', label: 'orders to pack', art: <Cut thing="box" x={112} y={88} h={76} /> },
        { number: '18', label: 'bags, buy more', art: <Cut thing="pack" x={104} y={92} w={112} h={76} /> },
        { number: '3', label: 'to deliver', art: <Cut thing="van" x={106} y={90} w={110} h={90} /> },
        { number: '$1,600', label: 'paid this week', art: <path d="M29 128V112M56 128V98M83 128V104M110 128V84M137 128V68" stroke={INK} strokeWidth="18" /> },
      ].map(({ number, label, art }, i) => (
        <g key={label} transform={`translate(${254 + (i % 2) * 172} ${60 + Math.floor(i / 2) * 179})`}>
          <g className={k.dealt} style={delay(0.1 + i * 0.1)}>
            <rect width="166" height="172" fill={i === 3 ? GOLD : i === 1 ? INK : MIST} />
            {art}
            <text x="14" y="46" fontSize={i === 3 ? 36 : 40} fill={i === 1 ? GOLD : INK} className={k.head}>
              {number}
            </text>
            <text x="14" y="156" fontSize="17" fill={i === 1 ? WHITE : INK} className={k.plain}>
              {label}
            </text>
          </g>
        </g>
      ))}
    </Screen>
  </g>
);

const LISTS: { title: string; count: number; cards: { label: string; art: React.ReactNode }[] }[] = [
  {
    title: 'Products',
    count: 340,
    cards: [
      { label: 'Headset', art: <Cut thing="phones" x={54} y={54} w={88} h={84} /> },
      { label: 'Backpack', art: <Cut thing="pack" x={54} y={54} w={96} h={84} /> },
      { label: 'Lamp', art: <Cut thing="lamp" x={54} y={54} h={84} /> },
    ],
  },
  {
    title: 'Shelves',
    count: 120,
    cards: [
      { label: 'Aisle 1', art: <Shot photo="aisle" x={8} y={8} w={92} h={90} /> },
      { label: 'Aisle 2', art: <Shot photo="rackb" x={8} y={8} w={92} h={90} /> },
      { label: 'Packing', art: <Shot photo="floor" x={8} y={8} w={92} h={90} /> },
    ],
  },
  {
    title: 'Contacts',
    count: 240,
    cards: [
      { label: 'Asha', art: <Face who="customer" x={8} y={8} w={92} h={90} bg={LINE} /> },
      { label: 'Bag Works', art: <Shot photo="racks" x={8} y={8} w={92} h={90} /> },
      { label: 'Van hire', art: <Cut thing="van" x={54} y={56} w={92} h={80} /> },
    ],
  },
];

const Lists: React.FC = () => (
  <>
    {LISTS.map(({ title, count, cards }, r) => (
      <g key={title} transform={`translate(0 ${10 + r * 142})`}>
        <g className={k.dealt} style={delay(r * 0.15)}>
          <rect width="150" height="136" fill={GOLD} />
          <text x="16" y="62" fontSize="46" className={k.head}>
            {count}
          </text>
          <text x="17" y="92" fontSize="19" className={k.plain}>
            {title}
          </text>
        </g>
        {cards.map(({ label, art }, i) => (
          <g key={label} className={k.dealt} style={delay(0.12 + r * 0.15 + i * 0.08)}>
            <Card x={156 + i * 114} y={0} w={108} h={136} label={label}>
              {art}
            </Card>
          </g>
        ))}
        <g className={k.dealt} style={delay(0.36 + r * 0.15)}>
          <rect x="498" width="102" height="136" fill="#1c1d1b" />
          <Tick x={549} y={54} r={20} />
          <text x="549" y="106" textAnchor="middle" fontSize="17" fill={WHITE} className={k.head}>
            +{count - 3}
          </text>
        </g>
      </g>
    ))}
  </>
);

/** One sale in the middle, and the four places that hear about it. */
const JoinedUp: React.FC<{ name: string }> = ({ name }) => (
  <>
    <path d="M182 90H300V130M418 90H300M182 350H300V310M418 350H300" className={k.wire} />
    <g className={k.arrive}>
      <rect x="206" y="112" width="188" height="216" fill={GOLD} />
      <Cut thing="box" x={300} y={192} h={122} grey />
      <text x="300" y="292" textAnchor="middle" fontSize="23" className={k.head}>
        1 order in
      </text>
      <Brand x={300} y={315} width={160} size={16} name={name} anchor="middle" />
    </g>
    {[
      { label: 'Online shop', x: 0, y: 10 },
      { label: 'Accounts', x: 418, y: 10 },
      { label: 'Customers', x: 0, y: 270 },
      { label: 'Van', x: 418, y: 270 },
    ].map(({ label, x, y }, i) => (
      <g key={label} transform={`translate(${x} ${y})`}>
        <g className={k.dealt} style={delay(0.25 + i * 0.15)}>
          <rect width="182" height="160" fill={WHITE} />
          {i === 0 && (
            <>
              <rect width="182" height="16" fill="#d3cfc6" />
              {[10, 20, 30].map((c) => (
                <circle key={c} cx={c} cy="8" r="3" />
              ))}
              {(['phones', 'pack', 'lamp'] as const).map((thing, n) => (
                <Cut key={thing} thing={thing} x={32 + n * 60} y={68} w={62} h={66} />
              ))}
            </>
          )}
          {i === 1 && (
            <>
              <text x="16" y="60" fontSize="40" className={k.head}>
                $900
              </text>
              <Tick x={27} y={91} r={11} />
              <text x="46" y="97" fontSize="17" className={k.plain}>
                Filed for you
              </text>
            </>
          )}
          {i === 2 && (
            <>
              <Face who="customer" x={0} y={0} w={78} h={118} bg={LINE} />
              <text x="88" y="52" fontSize="22" className={k.head}>
                Asha
              </text>
              <text x="88" y="76" fontSize="16" className={k.plain}>
                Bought a
              </text>
              <text x="88" y="96" fontSize="16" className={k.plain}>
                bag today
              </text>
            </>
          )}
          {i === 3 && <Cut thing="van" x={91} y={62} w={156} h={100} />}
          <rect y="118" width="182" height="42" fill={MIST} />
          <text x="16" y="145" fontSize="18" className={k.head}>
            {label}
          </text>
          {i === 3 && (
            <text x="166" y="145" textAnchor="end" fontSize="17" className={k.plain}>
              Friday
            </text>
          )}
        </g>
      </g>
    ))}
  </>
);

const JOBS_BY_HAND: { text: string; note: string; art: React.ReactNode }[] = [
  { text: 'Scan the shelf', note: 'The stock counts itself', art: <Shot photo="scan" x={0} y={0} w={104} h={98} /> },
  { text: 'Fill the box', note: 'Tick each thing off', art: <Cut thing="box" x={52} y={49} h={82} /> },
  { text: 'Roll it out', note: 'The van is told', art: <Load x={0} y={92} w={104} rows={2} /> },
];

const Guide: React.FC<{ name: string }> = ({ name }) => (
  <>
    <g className={k.arrive}>
      <Shot photo="reach" x={0} y={10} w={214} h={296} />
      <rect y="306" width="214" height="124" fill={GOLD} />
      <g fontSize="26" className={k.head}>
        <text x="18" y="346">We show</text>
        <text x="18" y="374">your team</text>
      </g>
      <text x="18" y="406" fontSize="17" className={k.plain}>
        Until it feels easy
      </text>
    </g>
    <g className={k.dealt} style={delay(0.15)}>
      <rect x="224" y="10" width="376" height="420" fill={WHITE} />
      <text x="244" y="52" fontSize="27" className={k.head}>
        How to pack an order
      </text>
      <Brand x={244} y={76} width={330} size={16} name={name} />
      {JOBS_BY_HAND.map(({ text, note, art }, i) => (
        <g key={text} transform={`translate(244 ${92 + i * 110})`}>
          <g className={k.dealt} style={delay(0.35 + i * 0.2)}>
            <Rule d="M0 0H336" />
            <g transform="translate(0 7)">
              <rect width="104" height="98" fill={MIST} />
              {art}
            </g>
            <text x="122" y="52" fontSize="22" className={k.head}>
              {i + 1}. {text}
            </text>
            <text x="122" y="78" fontSize="17" className={k.plain}>
              {note}
            </text>
          </g>
        </g>
      ))}
    </g>
  </>
);

export const IncludedScene: React.FC<SceneProps & { open: Delivery }> = ({ name, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'erp' && <Today name={name} />}
    {open === 'data' && <Lists />}
    {open === 'joined' && <JoinedUp name={name} />}
    {open === 'guide' && <Guide name={name} />}
  </Board>
);
