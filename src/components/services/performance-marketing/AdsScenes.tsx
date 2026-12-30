'use client';

import React from 'react';
import { AppBoard as Board, Brand, Button, GOLD, INK, IconMark, LINE, MIST, Tick, WHITE, delay } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import {
  ADS,
  BUDGET,
  CROWDS,
  DAYS,
  PAIRS,
  PEOPLE,
  PLAN,
  PRICE,
  WEEKS,
  WINNER,
  soldBy,
  type Ad,
  type Crowd,
  type Day,
  type Delivery,
  type Place,
  type Report,
} from './content';
import { AdArt, Shoe, Shot, photoOf, type Art } from './Pieces';
import s from './Ads.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
  name: string;
}

const dollars = (n: number) => `$${n.toLocaleString('en-US')}`;
const lineOf = (ad: Ad) => ADS.find(({ id }) => id === ad)?.line;

/* ---- Buyers: who gets to see the ad ---- */

export const BuyersScene: React.FC<SceneProps & { crowd: Crowd }> = ({ crowd, name: _name, ...scene }) => {
  const { pairs } = CROWDS.find(({ id }) => id === crowd) ?? CROWDS[0];
  return (
    <Board {...scene} play="">
      {PEOPLE.map(({ who, doing, near, looking }, i) => {
        const sees = crowd === 'everyone' || (crowd === 'nearby' ? near : looking);
        return (
          <g key={who} transform={`translate(${(i % 4) * 151} ${10 + Math.floor(i / 4) * 169})`}>
            <g className={k.dealt} style={delay(i * 0.05)}>
              <Shot photo={who} w={147} h={129} />
              <rect y="129" width="147" height="36" fill={sees ? GOLD : '#232422'} className={k.tint} />
              <text x="73.5" y="152.5" textAnchor="middle" fontSize="16" fill={sees ? INK : WHITE} className={k.tint} style={{ fontWeight: 600 }}>
                {doing}
              </text>
              <g className={s.gild}>
                <rect width="147" height="129" fill={sees ? GOLD : '#6f6d68'} className={k.tint} />
              </g>
            </g>
          </g>
        );
      })}
      <rect y="348" width="600" height="82" fill={WHITE} />
      <g key={crowd}>
        <text x="20" y="389" fontSize="36" className={`${k.head} ${k.number}`} style={delay(0.1)}>
          {pairs} {pairs === 1 ? 'pair' : 'pairs'}
        </text>
        {Array.from({ length: pairs }, (_, i) => (
          <g key={i} className={k.popped} style={delay(0.2 + i * 0.07)}>
            <Shoe x={562 - (pairs - 1 - i) * 43} y={389} h={54} />
          </g>
        ))}
      </g>
      <text x="21" y="414" fontSize="16" className={k.plain}>
        sold for every $100
      </text>
    </Board>
  );
};

/* ---- Ads: the same shoe, made for each place people look ---- */

const OTHERS: { photo: string; what: string; shop: string; price: number }[] = [
  { photo: 'jeans', what: 'Canvas low-tops', shop: 'Foot Works', price: 65 },
  { photo: 'dark', what: 'Plain trainers', shop: 'Street & Co', price: 72 },
];

const Search: React.FC<{ name: string }> = ({ name }) => (
  <>
    <rect y="10" width="600" height="420" fill={WHITE} />
    <rect x="20" y="26" width="560" height="48" rx="24" fill={WHITE} stroke={INK} strokeWidth="3" />
    <text x="44" y="57" fontSize="20" className={`${k.plain} ${k.typed}`} style={delay(0.1)}>
      white sneakers
    </text>
    <path d="M547 42a7.5 7.5 0 1 0 0.01 0M553 55l6 6" fill="none" stroke={INK} strokeWidth="3.5" />
    <g className={k.dealt} style={delay(0.6)}>
      <rect x="20" y="88" width="276" height="342" fill={GOLD} />
      <Shoe x={158} y={186} h={192} white turn={14} />
      <rect x="20" y="88" width="42" height="28" fill={INK} />
      <text x="41" y="108" textAnchor="middle" fontSize="16" fill={WHITE} className={k.head}>
        Ad
      </text>
      <text x="36" y="312" fontSize="22" className={k.head}>
        White sneakers
      </text>
      <text x="280" y="312" textAnchor="end" fontSize="22" className={k.head}>
        {dollars(PRICE)}
      </text>
      <Brand x={36} y={338} width={244} size={17} name={name} />
      <text x="36" y="360" fontSize="16" className={k.plain}>
        Free delivery, easy returns
      </text>
      <Button x={36} y={374} w={244} h={42} label="Shop now" />
    </g>
    {OTHERS.map(({ photo, what, shop, price }, i) => (
      <g key={what} transform={`translate(312 ${88 + i * 98})`} className={k.soft}>
        <Shot photo={photo} w={96} h={88} />
        <text x="110" y="30" fontSize="18" fill={INK} className={k.head}>
          {what}
        </text>
        <text x="110" y="53" fontSize="16">
          {shop}
        </text>
        <text x="110" y="76" fontSize="16">
          {dollars(price)}
        </text>
      </g>
    ))}
    {[
      ['Keep white shoes white', 'Baking soda, water and an', 'old toothbrush will do it.'],
      ['Do white shoes suit me?', 'Yes. They go with nearly', 'everything you own.'],
    ].map(([title, one, two], i) => (
      <g key={title} transform={`translate(312 ${304 + i * 70})`}>
        <text fontSize="17.5" className={k.head}>
          {title}
        </text>
        <text y="21" fontSize="15.5" className={k.soft}>
          {one}
        </text>
        <text y="40" fontSize="15.5" className={k.soft}>
          {two}
        </text>
      </g>
    ))}
  </>
);

const PHONE = 192;
const FEED: { ad: Art; button: string }[] = [
  { ad: 'five', button: 'Shop now' },
  { ad: 'shoe', button: 'Shop now' },
  { ad: 'stairs', button: 'Shop now' },
];

const Feed: React.FC<{ name: string }> = ({ name }) => (
  <>
    {FEED.map(({ ad, button }, i) => (
      <g key={ad} transform={`translate(${i * 204} 10)`}>
        <g className={k.dealt} style={delay(i * 0.12)}>
          <rect width={PHONE} height="420" rx="26" fill={INK} />
          <svg x="8" y="8" width={PHONE - 16} height="404">
            <clipPath id={`ad-screen-${i}`}>
              <rect width={PHONE - 16} height="404" rx="19" />
            </clipPath>
            <g clipPath={`url(#ad-screen-${i})`}>
              <rect width={PHONE - 16} height="404" fill={WHITE} />
              <circle cx="27" cy="29" r="14" fill={GOLD} />
              <text x="27" y="35" textAnchor="middle" fontSize="16" className={k.head}>
                {Array.from(name)[0]?.toUpperCase()}
              </text>
              <Brand x={49} y={28} width={118} size={15} name={name} />
              <text x="49" y="43" fontSize="12" className={k.soft}>
                Ad
              </text>
              <g transform="translate(0 56)">
                <AdArt ad={ad} w={PHONE - 16} h={288} size={23} />
              </g>
              <Button x={12} y={353} w={PHONE - 40} h={40} label={button} gold={i === 1} />
            </g>
          </svg>
        </g>
      </g>
    ))}
  </>
);

const Website: React.FC = () => (
  <>
    <rect y="10" width="600" height="420" fill={WHITE} />
    <text x="20" y="46" fontSize="26" className={k.head}>
      The Morning News
    </text>
    <text x="580" y="45" textAnchor="end" fontSize="16" className={k.plain}>
      Food
    </text>
    <path d="M20 60H580" stroke={INK} strokeWidth="3" />
    <g className={k.dealt} style={delay(0.35)}>
      <svg x="20" y="74" width="560" height="92" viewBox="0 0 560 92">
        <rect width="560" height="92" fill={GOLD} />
        <Shoe x={78} y={50} h={136} white turn={28} />
        <text x="168" y="57" fontSize="31" className={k.head}>
          Fresh pair.
        </text>
        <Button x={418} y={25} w={126} h={42} label="Shop now" />
      </svg>
    </g>
    <text x="20" y="206" fontSize="29" className={k.head}>
      Mangoes are back
    </text>
    <Shot photo="mango" x={20} y={222} w={176} h={208} />
    <text fontSize="16" className={k.soft}>
      {['The first boxes were', 'gone by noon. “People', 'queued from six,” says', 'Lata, who has sold', 'fruit here for years.', '', 'Her tip? Buy them firm', 'and wait two days.'].map((line, i) => (
        <tspan key={i} x="210" y={236 + i * 23}>
          {line}
        </tspan>
      ))}
    </text>
    <g className={k.dealt} style={delay(0.6)}>
      <g transform="translate(396 180)">
        <AdArt ad="grass" w={184} h={250} size={25} at="xMidYMin" />
      </g>
    </g>
  </>
);

export const PlacesScene: React.FC<SceneProps & { place: Place }> = ({ name, place, ...scene }) => (
  <Board {...scene} play={place}>
    {place === 'search' && <Search name={name} />}
    {place === 'social' && <Feed name={name} />}
    {place === 'website' && <Website />}
  </Board>
);

/* ---- Test: three ads, the same money, and one winner ---- */

export const TestScene: React.FC<SceneProps & { guess: Ad | null }> = ({ guess, name: _name, ...scene }) => (
  <Board {...scene} play="">
    {ADS.map((ad, i) => {
      const won = guess !== null && ad.id === WINNER;
      return (
        <g key={ad.id} transform={`translate(${i * 203} 10)`}>
          <g className={k.dealt} style={delay(i * 0.12)}>
            <AdArt ad={ad.id} w={194} h={306} size={30} at={ad.id === 'grass' ? 'xMidYMin' : undefined} />
            <g className={s.drain}>
              <rect width="194" height="306" fill="#808080" className={s.fade} style={{ opacity: guess && !won ? 1 : 0 }} />
            </g>
            <rect width="194" height="306" fill={INK} className={s.fade} style={{ opacity: guess && !won ? 0.45 : 0 }} />
            <rect y="306" width="194" height="114" fill={won ? GOLD : guess ? '#232422' : WHITE} className={k.tint} />
            {guess ? (
              <g className={k.number} style={delay(0.15 + i * 0.15)}>
                <text x="16" y="366" fontSize="52" fill={won ? INK : WHITE} className={k.head}>
                  {soldBy(ad, BUDGET / 3)}
                </text>
                <text x="17" y="395" fontSize="18" fill={won ? INK : WHITE} className={k.plain}>
                  pairs sold
                </text>
                {won && <Tick x={160} y={349} r={17} bg={INK} fg={WHITE} className={k.stamp} />}
              </g>
            ) : (
              <>
                <text x="16" y="366" fontSize="52" className={k.head}>
                  ?
                </text>
                <text x="17" y="395" fontSize="18" className={k.plain}>
                  Same money
                </text>
              </>
            )}
            {guess === ad.id && (
              <g className={k.popped} style={delay(0)}>
                <rect width="194" height="30" fill={WHITE} />
                <text x="97" y="21" textAnchor="middle" fontSize="17" className={k.head}>
                  Your pick
                </text>
              </g>
            )}
          </g>
        </g>
      );
    })}
  </Board>
);

/* ---- Budget: the slider moves the money between the ads ---- */

const TALL = 240;
const BASE = 306;

export const splitOf = (best: number): Record<Ad, number> => ({ grass: best, shoe: (BUDGET - best) / 2, offer: (BUDGET - best) / 2 });
export const pairsFor = (best: number) => ADS.reduce((all, ad) => all + soldBy(ad, splitOf(best)[ad.id]), 0);

export const BudgetScene: React.FC<SceneProps & { best: number }> = ({ best, name: _name, ...scene }) => {
  const split = splitOf(best);
  return (
    <Board {...scene} play="">
      <rect y="10" width="600" height="420" fill={WHITE} />
      {ADS.map((ad, i) => {
        const money = split[ad.id];
        const tall = Math.max(money, 15) / BUDGET;
        return (
          <g key={ad.id} transform={`translate(${i * 200} 0)`}>
            {/* More of the photo shows as its money grows */}
            <svg x="8" y={BASE - TALL} width="184" height={TALL}>
              <g className={s.lift} style={{ transform: `translateY(${TALL * (1 - tall) * (ad.id === 'grass' ? 0.85 : 0.5)}px)` }}>
                <Shot photo={photoOf(ad.id)} x={1} w={182} h={TALL} at={ad.id === 'grass' ? 'xMidYMin' : 'xMidYMid'} />
              </g>
              <rect x="-1" width="186" height={TALL} fill={MIST} className={s.lift} style={{ transform: `translateY(${-TALL * tall}px)` }} />
            </svg>
            <g className={s.lift} style={{ transform: `translateY(${-(TALL * money) / BUDGET}px)` }}>
              <text x="100" y={BASE - 11} textAnchor="middle" fontSize="28" className={k.head}>
                {dollars(money)}
              </text>
            </g>
            <text x="10" y={BASE + 27} fontSize="17.5" className={k.head}>
              {ad.line}
            </text>
            <text x="190" y={BASE + 27} textAnchor="end" fontSize="17" className={k.plain}>
              {soldBy(ad, money)} pairs
            </text>
          </g>
        );
      })}
      <rect y="348" width="600" height="82" fill={INK} />
      <text x="24" y="384" fontSize="18" fill={WHITE} className={k.plain}>
        {dollars(BUDGET)} on ads sells
      </text>
      <text x="24" y="409" fontSize="18" fill={WHITE} className={k.plain}>
        {pairsFor(best)} pairs of shoes
      </text>
      <text x="578" y="406" textAnchor="end" fontSize="46" fill={GOLD} className={k.head}>
        {dollars(pairsFor(best) * PRICE)}
      </text>
    </Board>
  );
};

/* ---- Reminders: one shopper, three days ---- */

const SHE: Record<Day, string> = { one: 'Looks, then leaves', two: 'Sees them again', three: 'Buys them' };

export const RemindersScene: React.FC<SceneProps & { day: Day }> = ({ name, day, ...scene }) => (
  <Board {...scene} play="">
    <Shot photo="neha-tall" x={0} y={10} w={228} h={356} at="xMidYMin" />
    <rect y="300" width="228" height="66" fill={GOLD} />
    <text x="16" y="328" fontSize="22" className={k.head}>
      Neha
    </text>
    <text x="16" y="352" fontSize="17" className={k.plain}>
      {SHE[day]}
    </text>
    <g key={day} className={k.arrive}>
      {day === 'one' && (
        <>
          <rect x="236" y="10" width="364" height="356" fill={WHITE} />
          <Brand x={256} y={44} width={320} size={21} name={name} />
          <rect x="256" y="60" width="324" height="196" fill={GOLD} />
          <Shoe x={418} y={158} h={216} white turn={14} />
          <text x="256" y="292" fontSize="25" className={k.head}>
            White sneakers
          </text>
          <text x="580" y="292" textAnchor="end" fontSize="25" className={k.head}>
            {dollars(PRICE)}
          </text>
          <g className={k.popped} style={delay(0.8)}>
            <rect x="256" y="310" width="324" height="40" fill={INK} />
            <text x="418" y="336" textAnchor="middle" fontSize="18" fill={WHITE} className={k.head}>
              Left without buying
            </text>
          </g>
        </>
      )}
      {day === 'two' && (
        <>
          <rect x="236" y="10" width="364" height="356" fill={WHITE} />
          <Shot photo="chai" x={236} y={10} w={118} h={150} />
          <text fontSize="25" className={k.head}>
            <tspan x="372" y="48">
              Perfect
            </tspan>
            <tspan x="372" y="74">
              masala chai
            </tspan>
          </text>
          <text fontSize="16" className={k.soft}>
            <tspan x="372" y="102">
              Crush the ginger first.
            </tspan>
            <tspan x="372" y="123">
              Then let it boil twice,
            </tspan>
            <tspan x="372" y="144">
              and don’t rush it.
            </tspan>
          </text>
          <g className={k.dealt} style={delay(0.4)}>
            <rect x="236" y="168" width="364" height="198" fill={GOLD} />
            <Shoe x={506} y={266} h={196} white />
            <Brand x={256} y={200} width={160} size={17} name={name} />
            <text fontSize="33" className={k.head}>
              <tspan x="256" y="242">
                Still
              </tspan>
              <tspan x="256" y="273">
                thinking?
              </tspan>
            </text>
            <Button x={256} y={300} w={144} h={46} label="Take a look" />
          </g>
        </>
      )}
      {day === 'three' && (
        <>
          <Shot photo="jeans" x={236} y={10} w={364} h={266} at="xMinYMid" />
          <rect x="236" y="276" width="364" height="90" fill={GOLD} />
          <text x="256" y="320" fontSize="36" className={k.head}>
            Sold
          </text>
          <text x="257" y="348" fontSize="19" className={k.plain}>
            1 pair, {dollars(PRICE)}
          </text>
          <Tick x={562} y={321} r={21} bg={INK} fg={WHITE} className={k.stamp} />
        </>
      )}
    </g>
    {DAYS.map(({ id, label }, i) => (
      <g key={id} transform={`translate(${i * 203} 376)`}>
        <rect width="194" height="54" fill={id === day ? WHITE : '#232422'} className={k.tint} />
        <text x="97" y="34" textAnchor="middle" fontSize="19" fill={id === day ? INK : WHITE} className={id === day ? k.head : k.plain}>
          {label}
        </text>
      </g>
    ))}
  </Board>
);

/* ---- Results: the monthly report ---- */

const Page: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => (
  <svg y="10" width="600" height="420" viewBox="0 0 600 420">
    <rect width="600" height="420" fill={WHITE} />
    <rect width="600" height="50" fill={INK} />
    <Brand x={20} y={34} width={380} size={23} name={name} fill={WHITE} />
    <text x="580" y="33" textAnchor="end" fontSize="18" fill={WHITE} className={k.plain}>
      This month
    </text>
    {children}
  </svg>
);

const Sold: React.FC = () => (
  <>
    <Shot photo="low" x={0} y={50} w={222} h={262} at="xMidYMax" />
    <rect y="312" width="222" height="108" fill={GOLD} />
    <text x="20" y="366" fontSize="50" className={`${k.head} ${k.number}`} style={delay(0.1)}>
      {dollars(PAIRS * PRICE)}
    </text>
    <text x="21" y="394" fontSize="18" className={k.plain}>
      from {PAIRS} pairs
    </text>
    {WEEKS.map((pairs, i) => {
      const tall = pairs * 8;
      return (
        <g key={i} transform={`translate(${242 + i * 88} 0)`}>
          <rect y={372 - tall} width="74" height={tall} fill={i === WEEKS.length - 1 ? GOLD : INK} className={s.grow} style={delay(0.2 + i * 0.12)} />
          <text x="37" y={360 - tall} textAnchor="middle" fontSize="27" className={`${k.head} ${k.number}`} style={delay(0.6 + i * 0.12)}>
            {pairs}
          </text>
          <text x="37" y="400" textAnchor="middle" fontSize="17" className={k.plain}>
            Week {i + 1}
          </text>
        </g>
      );
    })}
  </>
);

const Spent: React.FC = () => (
  <>
    {ADS.map(({ id, line }, i) => (
      <g key={id} transform={`translate(0 ${50 + i * 123.4})`}>
        <g className={k.dealt} style={delay(0.1 + i * 0.12)}>
          {i > 0 && <path d="M0 0H600" stroke={LINE} strokeWidth="2" />}
          <Shot photo={photoOf(id)} x={20} y={14} w={96} h={96} at={id === 'grass' ? 'xMidYMin' : 'xMidYMid'} />
          <text x="134" y="54" fontSize="25" className={k.head}>
            {line}
          </text>
          <text x="580" y="54" textAnchor="end" fontSize="29" className={k.head}>
            {dollars(PLAN[id])}
          </text>
          <rect x="134" y="72" width="446" height="22" fill={MIST} />
          <rect x="134" y="72" width={(446 * PLAN[id]) / BUDGET} height="22" fill={id === WINNER ? GOLD : INK} className={k.bar} style={delay(0.4 + i * 0.12)} />
        </g>
      </g>
    ))}
  </>
);

const NEXT: { verb: string; why: string; ad: Art }[] = [
  { verb: 'Keep', why: 'It sells the most', ad: 'grass' },
  { verb: 'Stop', why: 'It sells the least', ad: 'shoe' },
  { verb: 'Try', why: 'A new one to test', ad: 'light' },
];

const Next: React.FC = () => (
  <>
    {NEXT.map(({ verb, why, ad }, i) => (
      <g key={verb} transform={`translate(${18 + i * 192} 66)`}>
        <g className={k.dealt} style={delay(0.1 + i * 0.15)}>
          <AdArt ad={ad} w={180} h={250} size={26} at={ad === 'grass' ? 'xMidYMin' : undefined} />
          {verb === 'Stop' && (
            <>
              <rect width="180" height="250" fill="#808080" className={s.drain} />
              <rect width="180" height="250" fill={WHITE} opacity="0.5" />
            </>
          )}
          <text x="0" y="292" fontSize="33" className={k.head}>
            {verb}
          </text>
          <text x="1" y="320" fontSize="18" className={k.plain}>
            {why}
          </text>
        </g>
      </g>
    ))}
  </>
);

export const ResultsScene: React.FC<SceneProps & { report: Report }> = ({ name, report, ...scene }) => (
  <Board {...scene} play={report}>
    <Page name={name}>
      {report === 'spent' && <Spent />}
      {report === 'sold' && <Sold />}
      {report === 'next' && <Next />}
    </Page>
  </Board>
);

/* ---- What you get ---- */

const SIZES: { ad: Art; x: number; y: number; w: number; h: number; size: number }[] = [
  { ad: 'grass', x: 0, y: 10, w: 196, h: 420, size: 30 },
  { ad: 'offer', x: 204, y: 10, w: 396, h: 134, size: 32 },
  { ad: 'stairs', x: 204, y: 152, w: 194, h: 278, size: 25 },
  { ad: 'shoe', x: 406, y: 152, w: 194, h: 278, size: 30 },
];

const EverySize: React.FC = () => (
  <>
    {SIZES.map(({ ad, x, y, w, h, size }, i) => (
      <g key={ad} transform={`translate(${x} ${y})`}>
        <g className={k.dealt} style={delay(i * 0.12)}>
          <AdArt ad={ad} w={w} h={h} size={size} />
        </g>
      </g>
    ))}
  </>
);

const CHECKS = [
  { day: 'Monday', did: 'Put more on “Feet up.”' },
  { day: 'Wednesday', did: 'Switched off “Fresh pair.”' },
  { day: 'Friday', did: 'Started a new ad' },
];

const LookedAfter: React.FC = () => (
  <>
    <g className={k.arrive}>
      <Shot photo="arun" x={0} y={10} w={220} h={344} at="xMinYMid" />
      <rect y="354" width="220" height="76" fill={GOLD} />
      <text x="18" y="387" fontSize="24" className={k.head}>
        Arun
      </text>
      <text x="18" y="412" fontSize="17" className={k.plain}>
        Runs your ads
      </text>
    </g>
    {CHECKS.map(({ day, did }, i) => (
      <g key={day} className={k.dealt} style={delay(0.2 + i * 0.2)}>
        <rect x="228" y={10 + i * 142} width="372" height="136" fill={WHITE} />
        <Tick x={266} y={78 + i * 142} r={19} />
        <text x="302" y={69 + i * 142} fontSize="18" className={k.plain}>
          {day}
        </text>
        <text x="302" y={97 + i * 142} fontSize="21" className={k.head}>
          {did}
        </text>
      </g>
    ))}
  </>
);

const Leads: React.FC<{ name: string }> = ({ name }) => (
  <>
    <g className={k.arrive}>
      <rect y="10" width="292" height="420" fill={WHITE} />
      <Shot photo="priya" x={0} y={10} w={292} h={196} />
      <Brand x={20} y={238} width={250} size={17} name={name} />
      <text fontSize="26" className={k.head}>
        <tspan x="20" y="280">
          “Do you have
        </tspan>
        <tspan x="20" y="309">
          30 pairs for
        </tspan>
        <tspan x="20" y="338">
          our office?”
        </tspan>
      </text>
      <Button x={20} y={364} w={252} h={46} label="Send" />
    </g>
    <path d="M292 220H330" className={k.wire} />
    <g className={k.dealt} style={delay(0.5)}>
      <rect x="330" y="10" width="270" height="420" fill={GOLD} />
      <IconMark icon="chat" x={366} y={52} scale={1.5} />
      <text x="394" y="60" fontSize="25" className={k.head}>
        New lead
      </text>
      <path d="M350 86H580" stroke={INK} strokeWidth="3" />
      {[
        ['Who', 'Priya'],
        ['Wants', '30 pairs'],
        ['Worth', dollars(30 * PRICE)],
      ].map(([what, value], i) => (
        <g key={what} className={k.number} style={delay(0.8 + i * 0.15)}>
          <text x="350" y={118 + i * 62} fontSize="17" className={k.plain}>
            {what}
          </text>
          <text x="350" y={145 + i * 62} fontSize="26" className={k.head}>
            {value}
          </text>
        </g>
      ))}
      <g className={k.popped} style={delay(1.4)}>
        <rect x="350" y="312" width="230" height="98" fill={INK} />
        <Shot photo="vikram" x={350} y={312} w={92} h={98} />
        <text x="456" y="356" fontSize="20" fill={WHITE} className={k.head}>
          Vikram
        </text>
        <text x="456" y="380" fontSize="17" fill={WHITE} className={k.plain}>
          is on it
        </text>
      </g>
    </g>
  </>
);

export const IncludedScene: React.FC<SceneProps & { open: Delivery }> = ({ name, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'ads' && <EverySize />}
    {open === 'managed' && <LookedAfter />}
    {open === 'leads' && <Leads name={name} />}
    {open === 'report' && (
      <Page name={name}>
        <Sold />
      </Page>
    )}
  </Board>
);

/** What a visitor's split means, in words. */
export const splitAdvice = (best: number) => {
  if (best < 350) return `“${lineOf(WINNER)}” sells the most, but it’s being starved.`;
  if (best < 600) return 'Better. The money is moving to the ad that sells.';
  if (best <= 800) return 'That’s the sweet spot.';
  return 'Too far. The same people see one ad too often, so each dollar sells less.';
};
