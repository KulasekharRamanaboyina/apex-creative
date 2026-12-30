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
import { AdArt, Shoe, Shot, Words } from './Pieces';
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
  const { pairs, verdict } = CROWDS.find(({ id }) => id === crowd) ?? CROWDS[0];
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
              <rect width="147" height="129" fill={INK} className={s.fade} style={{ opacity: sees ? 0 : 0.72 }} />
            </g>
          </g>
        );
      })}
      <rect y="348" width="600" height="82" fill={WHITE} />
      <text x="20" y="384" fontSize="17" className={k.plain}>
        Spend $100, sell
      </text>
      <text x="20" y="409" fontSize="17" className={k.soft}>
        {verdict}
      </text>
      <g key={crowd} className={k.number} style={delay(0.25)}>
        <text x="582" y="407" textAnchor="end" fontSize="46" className={k.head}>
          {pairs} {pairs === 1 ? 'pair' : 'pairs'}
        </text>
      </g>
    </Board>
  );
};

/* ---- Ads: the same shoe, made for each place people look ---- */

const Search: React.FC<{ name: string }> = ({ name }) => (
  <>
    <rect y="10" width="600" height="420" fill={WHITE} />
    <rect x="24" y="30" width="552" height="52" rx="26" fill={WHITE} stroke={INK} strokeWidth="3" />
    <text x="50" y="63" fontSize="21" className={`${k.plain} ${k.typed}`} style={delay(0.1)}>
      white sneakers
    </text>
    <path d="M541 52a8 8 0 1 0 0.01 0M547 65l7 7" transform="translate(0 -4)" fill="none" stroke={INK} strokeWidth="3.5" />
    <g className={k.dealt} style={delay(0.7)}>
      <rect x="24" y="100" width="552" height="196" fill={GOLD} />
      <rect x="396" y="100" width="180" height="196" fill={INK} />
      <Shoe x={486} y={198} h={180} white />
      <rect x="44" y="120" width="38" height="26" fill={INK} />
      <text x="63" y="139" textAnchor="middle" fontSize="16" fill={WHITE} className={k.head}>
        Ad
      </text>
      <Brand x={94} y={140} width={286} size={18} name={name} />
      <text x="44" y="186" fontSize="29" className={k.head}>
        White sneakers, {dollars(PRICE)}
      </text>
      <text x="44" y="214" fontSize="18" className={k.plain}>
        Free delivery, easy returns
      </text>
      <Button x={44} y={234} w={136} h={44} label="Shop now" />
    </g>
    <Words x={24} y={328} widths={[230]} tall={16} />
    <Words x={24} y={352} widths={[470]} />
    <Words x={24} y={388} widths={[190]} tall={16} />
    <Words x={24} y={412} widths={[420]} />
  </>
);

const Feed: React.FC<{ name: string }> = ({ name }) => (
  <>
    <g className={k.dealt} style={delay(0)}>
      <g transform="translate(66 10)">
        <rect width="224" height="420" rx="26" fill={INK} />
        <rect x="9" y="9" width="206" height="402" rx="18" fill={WHITE} />
        <circle cx="36" cy="38" r="15" fill={GOLD} />
        <text x="36" y="44" textAnchor="middle" fontSize="18" className={k.head}>
          {Array.from(name)[0]?.toUpperCase()}
        </text>
        <Brand x={60} y={37} width={146} size={17} name={name} />
        <text x="60" y="53" fontSize="13" className={k.soft}>
          Ad
        </text>
        <g transform="translate(9 66)">
          <AdArt ad="shoe" w={206} h={276} size={27} />
        </g>
        <Button x={24} y={354} w={176} h={42} label="Shop now" />
      </g>
    </g>
    <g className={k.dealt} style={delay(0.15)}>
      <g transform="translate(310 10)">
        <rect width="224" height="420" rx="26" fill={INK} />
        <rect x="9" y="9" width="206" height="402" rx="18" fill={WHITE} />
        <path d="M24 24H108" stroke={INK} strokeWidth="4" />
        <path d="M116 24H200" stroke={LINE} strokeWidth="4" />
        <Shot photo="feetup" x={9} y={38} w={206} h={278} at="xMidYMax" />
        <text x="24" y="343" fontSize="24" className={k.head}>
          Feet up.
        </text>
        <Button x={24} y={354} w={176} h={42} label="Shop now" gold />
      </g>
    </g>
  </>
);

const Website: React.FC = () => (
  <>
    <rect y="10" width="600" height="420" fill={WHITE} />
    <rect y="10" width="600" height="48" fill={INK} />
    <text x="24" y="42" fontSize="23" fill={WHITE} className={k.head}>
      The Morning News
    </text>
    <g className={k.dealt} style={delay(0.35)}>
      <rect x="24" y="74" width="552" height="100" fill={GOLD} />
      <Shoe x={100} y={124} h={128} white turn={28} />
      <text x="190" y="134" fontSize="32" className={k.head}>
        Fresh pair.
      </text>
      <Button x={428} y={102} w={128} h={44} label="Shop now" />
    </g>
    <text x="24" y="216" fontSize="28" className={k.head}>
      Mangoes are back
    </text>
    <Words x={24} y={242} widths={[330, 350, 310, 340]} />
    <Shot photo="lata" x={24} y={314} w={168} h={116} />
    <Words x={208} y={328} widths={[150, 166, 140, 160, 120]} />
    <g className={k.dealt} style={delay(0.6)}>
      <g transform="translate(398 190)">
        <AdArt ad="grass" w={178} h={240} size={23} />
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
            <AdArt ad={ad.id} w={194} h={306} size={28} />
            <rect width="194" height="306" fill={INK} className={s.fade} style={{ opacity: guess && !won ? 0.6 : 0 }} />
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

const TALL = 190;
const BASE = 262;

export const splitOf = (best: number): Record<Ad, number> => ({ grass: best, shoe: (BUDGET - best) / 2, offer: (BUDGET - best) / 2 });
export const pairsFor = (best: number) => ADS.reduce((all, ad) => all + soldBy(ad, splitOf(best)[ad.id]), 0);

export const BudgetScene: React.FC<SceneProps & { best: number }> = ({ best, name: _name, ...scene }) => {
  const split = splitOf(best);
  return (
    <Board {...scene} play="">
      <rect y="10" width="600" height="420" fill={WHITE} />
      {ADS.map((ad, i) => {
        const money = split[ad.id];
        return (
          <g key={ad.id} transform={`translate(${i * 200} 0)`}>
            {i > 0 && <path d="M0 30V332" stroke={LINE} strokeWidth="2" />}
            <rect x="20" y={BASE - TALL} width="160" height={TALL} fill={ad.id === WINNER ? GOLD : INK} className={s.column2} style={{ transform: `scaleY(${Math.max(money, 6) / BUDGET})` }} />
            <g className={s.lift} style={{ transform: `translateY(${-(TALL * money) / BUDGET}px)` }}>
              <text x="100" y={BASE - 11} textAnchor="middle" fontSize="27" className={k.head}>
                {dollars(money)}
              </text>
            </g>
            <svg x="20" y={BASE + 10} width="62" height="62" viewBox="0 0 62 62">
              <rect width="62" height="62" fill={ad.id === 'offer' ? INK : MIST} />
              {ad.id === 'grass' ? <Shot photo="feetup" w={62} h={62} at="xMidYMin" /> : <Shoe x={31} y={31} h={58} />}
            </svg>
            <text x="92" y={BASE + 34} fontSize="17.5" className={k.head}>
              {ad.line}
            </text>
            <text x="92" y={BASE + 59} fontSize="18" className={k.plain}>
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
          <Shoe x={418} y={158} h={190} white />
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
          <text x="256" y="48" fontSize="25" className={k.head}>
            Perfect masala chai
          </text>
          <Words x={256} y={72} widths={[310, 324, 280]} />
          <g className={k.dealt} style={delay(0.4)}>
            <rect x="256" y="126" width="324" height="170" fill={GOLD} />
            <Shoe x={504} y={208} h={160} white />
            <Brand x={272} y={154} width={150} size={16} name={name} />
            <text fontSize="28" className={k.head}>
              <tspan x="272" y="190">
                Still
              </tspan>
              <tspan x="272" y="217">
                thinking?
              </tspan>
            </text>
            <Button x={272} y={236} w={134} h={42} label="Take a look" />
          </g>
          <Words x={256} y={322} widths={[324, 290]} />
        </>
      )}
      {day === 'three' && (
        <>
          <rect x="236" y="10" width="364" height="356" fill={GOLD} />
          <Shoe x={440} y={150} h={270} white />
          <Tick x={278} y={52} r={20} bg={INK} fg={WHITE} className={k.stamp} />
          <text x="256" y="312" fontSize="42" className={k.head}>
            Sold
          </text>
          <text x="257" y="342" fontSize="19" className={k.plain}>
            1 pair, {dollars(PRICE)}
          </text>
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
    <rect y="50" width="222" height="370" fill={GOLD} />
    <text x="20" y="112" fontSize="50" className={`${k.head} ${k.number}`} style={delay(0.1)}>
      {dollars(PAIRS * PRICE)}
    </text>
    <text x="21" y="140" fontSize="19" className={k.plain}>
      from {PAIRS} pairs
    </text>
    <Shoe x={111} y={276} h={220} white />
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
          <svg x="20" y="14" width="96" height="96" viewBox="0 0 96 96">
            <rect width="96" height="96" fill={id === 'offer' ? INK : MIST} />
            {id === 'grass' ? <Shot photo="feetup" w={96} h={96} at="xMidYMin" /> : <Shoe x={48} y={48} h={90} />}
          </svg>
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

const NEXT: { verb: string; why: string; art: React.ReactNode }[] = [
  { verb: 'Keep', why: 'It sells the most', art: <AdArt ad="grass" w={180} h={250} size={24} /> },
  { verb: 'Stop', why: 'It sells the least', art: <AdArt ad="shoe" w={180} h={250} size={24} /> },
  {
    verb: 'Try',
    why: 'A new one to test',
    art: (
      <>
        <Shot photo="road" w={180} h={204} at="xMinYMid" />
        <rect y="204" width="180" height="46" fill={INK} />
        <text x="14" y="235" fontSize="24" fill={WHITE} className={k.head}>
          Late?
        </text>
      </>
    ),
  },
];

const Next: React.FC = () => (
  <>
    {NEXT.map(({ verb, why, art }, i) => (
      <g key={verb} transform={`translate(${18 + i * 192} 66)`}>
        <g className={k.dealt} style={delay(0.1 + i * 0.15)}>
          {art}
          {verb === 'Stop' && <rect width="180" height="250" fill={WHITE} opacity="0.65" />}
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

const EverySize: React.FC = () => (
  <>
    <g className={k.dealt} style={delay(0)}>
      <g transform="translate(0 10)">
        <AdArt ad="grass" w={196} h={420} size={30} />
      </g>
    </g>
    <g className={k.dealt} style={delay(0.12)}>
      <rect x="204" y="10" width="396" height="102" fill={GOLD} />
      <Shoe x={278} y={61} h={128} white turn={28} />
      <text x="366" y="72" fontSize="33" className={k.head}>
        Fresh pair.
      </text>
    </g>
    <g className={k.dealt} style={delay(0.24)}>
      <g transform="translate(204 120)">
        <AdArt ad="offer" w={194} h={310} size={30} />
      </g>
    </g>
    <g className={k.dealt} style={delay(0.36)}>
      <Shot photo="road" x={406} y={120} w={194} h={110} at="xMinYMid" />
      <rect x="406" y="230" width="194" height="45" fill={WHITE} />
      <text x="420" y="261" fontSize="24" className={k.head}>
        Late?
      </text>
    </g>
    <g className={k.dealt} style={delay(0.48)}>
      <rect x="406" y="283" width="194" height="147" fill={WHITE} />
      <Shoe x={503} y={356} h={142} />
    </g>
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
