'use client';

import React from 'react';
import { AppBoard as Board, Brand, Button, GOLD, INK, LINE, MIST, Tick, WHITE, delay, vars } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import {
  FIXES,
  LEAVE,
  MENTIONS,
  MONTHS,
  PEOPLE,
  QUERIES,
  STAYED,
  type Delivery,
  type Fix,
  type Listing,
  type Mention,
  type Month,
  type Query,
} from './content';
import { Pin, SearchBar, Shot, Star } from './Pieces';
import s from './Search.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
  name: string;
}

/** Charcoal, for panels that sit on the black stage. */
const COAL = '#232422';
const count = (n: number) => n.toLocaleString('en-US');

const Lines: React.FC<{ x: number; y: number; gap: number; lines: string[] }> = ({ x, y, gap, lines }) => (
  <>
    {lines.map((line, i) => (
      <tspan key={i} x={x} y={y + i * gap}>
        {line}
      </tspan>
    ))}
  </>
);

/* ---- Words: what people type, and what they're after ---- */

const AFTER: Record<Exclude<Query, 'fancy'>, { who: string; wants: string; buys: boolean }[]> = {
  broad: [
    { who: 'social/dev', wants: 'To draw one', buys: false },
    { who: 'ads/lata', wants: 'To plant some', buys: false },
    { who: 'ads/arun', wants: 'To name one', buys: false },
    { who: 'ads/priya', wants: 'To buy some', buys: true },
  ],
  ready: [
    { who: 'social/regular', wants: 'For her mum', buys: true },
    { who: 'ads/karan', wants: 'For his wife', buys: true },
    { who: 'ads/usha', wants: 'For a friend', buys: true },
    { who: 'social/foodie', wants: 'For his boss', buys: true },
  ],
};

export const WordsScene: React.FC<SceneProps & { query: Query }> = ({ query, name: _name, ...scene }) => {
  const { typed, looks, verdict } = QUERIES.find(({ id }) => id === query) ?? QUERIES[0];
  const good = query === 'ready';
  return (
    <Board {...scene} play={query}>
      <SearchBar x={0} y={10} w={600} h={62} typed={typed} size={26} />
      {query === 'fancy' ? (
        <g className={k.dealt} style={delay(0.6)}>
          <Shot photo="seo/florist" x={0} y={82} w={600} h={256} at="xMidYMax" />
        </g>
      ) : (
        AFTER[query].map(({ who, wants, buys }, i) => (
          <g key={who} transform={`translate(${i * 151} 82)`}>
            <g className={k.dealt} style={delay(0.6 + i * 0.12)}>
              <Shot photo={who} w={147} h={214} />
              <rect y="214" width="147" height="42" fill={buys ? GOLD : COAL} />
              <text x="73.5" y="241" textAnchor="middle" fontSize="18" fill={buys ? INK : WHITE} className={k.head}>
                {wants}
              </text>
            </g>
          </g>
        ))
      )}
      <g className={k.dealt} style={delay(1)}>
        <rect y="346" width="600" height="84" fill={good ? GOLD : WHITE} />
        <text x="20" y="386" fontSize="36" className={k.head}>
          {count(looks)}
        </text>
        <text x="21" y="412" fontSize="17" className={k.plain}>
          searches a month
        </text>
        <text x="580" y="396" textAnchor="end" fontSize="20" className={k.head}>
          {verdict}
        </text>
      </g>
    </Board>
  );
};

/* ---- Page: one page, improved a bit at a time ---- */

export const PageScene: React.FC<SceneProps & { fix: Fix }> = ({ fix, name, ...scene }) => {
  const done = FIXES.findIndex(({ id }) => id === fix);
  const { place, why } = FIXES[done];
  return (
    <Board {...scene} play="">
      <rect y="10" width="386" height="420" fill={WHITE} />
      <Brand x={20} y={44} width={210} size={20} name={name} />
      <text x="366" y="43" textAnchor="end" fontSize="16" className={k.plain}>
        Contact
      </text>
      <path d="M0 60H386" stroke={INK} strokeWidth="2.5" />
      {done === 0 && (
        <g key="before" className={k.arrive}>
          <text x="193" y="170" textAnchor="middle" fontSize="24" className={k.head}>
            Welcome to our website
          </text>
          <text textAnchor="middle" fontSize="17" className={k.soft}>
            <Lines x={193} y={206} gap={26} lines={['We are passionate about', 'delivering floral excellence', 'and curated botanical', 'experiences for all.']} />
          </text>
          <text x="193" y="336" textAnchor="middle" fontSize="17" textDecoration="underline" className={k.plain}>
            Click here
          </text>
        </g>
      )}
      {done > 0 && (
        <g key="after" className={k.arrive}>
          <text fontSize="31" className={k.head}>
            <Lines x={20} y={100} gap={31} lines={['Birthday flowers,', 'delivered today']} />
          </text>
          {done === 1 && (
            <text fontSize="18" className={k.plain}>
              <Lines
                x={20}
                y={170}
                gap={27}
                lines={['Order by 4 pm and we’ll bring them', 'round the same day, anywhere', 'in town.', '', 'Sunflowers, roses and marigolds,', 'picked this morning and wrapped', 'by hand. We’ll write the card too.']}
              />
            </text>
          )}
          {done > 1 && (
            <g key="photos">
              {['seo/wrapped', 'seo/roses', 'seo/peonies'].map((photo, i) => (
                <g key={photo} className={k.dealt} style={delay(0.1 + i * 0.12)}>
                  <Shot photo={photo} x={20 + i * 118} y={150} w={110} h={156} at="xMidYMid" />
                  <text x={20 + i * 118} y="328" fontSize="16" className={k.head}>
                    {['Sunny', 'Golden', 'Classic'][i]}
                  </text>
                </g>
              ))}
              <text x="20" y="376" fontSize="17" className={k.plain}>
                {done === 2 ? 'Order by 4 pm for today' : ''}
              </text>
            </g>
          )}
          {done > 2 && (
            <g key="facts">
              {['$12', '$18', '$15'].map((price, i) => (
                <text key={price} x={130 + i * 118} y="328" textAnchor="end" fontSize="16" className={`${k.plain} ${k.number}`} style={delay(0.2 + i * 0.1)}>
                  {price}
                </text>
              ))}
              <g className={k.dealt} style={delay(0.5)}>
                <text fontSize="16" className={k.plain}>
                  <Lines x={20} y={376} gap={23} lines={['Open 8 to 8, every day', 'Free delivery in town']} />
                </text>
                <Button x={254} y={358} w={112} h={46} label="Order" gold />
              </g>
            </g>
          )}
        </g>
      )}
      <rect x="394" y="10" width="206" height="420" fill={INK} />
      <text fontSize="17" fill={WHITE} className={k.plain}>
        <Lines x={412} y={44} gap={22} lines={['Someone searches', '“birthday flowers”.', 'This page comes']} />
      </text>
      <text key={place} x="411" y="146" fontSize={place.length > 5 ? 45 : 56} fill={GOLD} className={`${k.head} ${k.number}`}>
        {place}
      </text>
      <path d="M412 172H582" stroke="#3a3b38" strokeWidth="2" />
      {FIXES.slice(1).map(({ id }, i) => {
        const has = i < done;
        return (
          <g key={id} transform={`translate(412 ${204 + i * 40})`}>
            {has ? <Tick x={11} y={0} r={11} className={k.stamp} /> : <circle cx="11" r="10" fill="none" stroke="#6f6d68" strokeWidth="2" />}
            <text x="34" y="6" fontSize="18" fill={has ? WHITE : '#a5a29a'} className={k.plain}>
              {['Plain words', 'Real photos', 'Prices, hours'][i]}
            </text>
          </g>
        );
      })}
      <g key={place + fix} className={k.number} style={delay(0.15)}>
        <text fontSize="20" fill={WHITE} className={k.head}>
          <Lines x={412} y={364} gap={25} lines={why} />
        </text>
      </g>
    </Board>
  );
};

/* ---- Speed: the slider makes everyone wait ---- */

export const SpeedScene: React.FC<SceneProps & { seconds: number }> = ({ seconds, name, ...scene }) => {
  const stayed = STAYED[seconds - 1];
  const takes = vars({ '--takes': `${seconds}s` });
  return (
    <Board {...scene} play="">
      <g transform="translate(0 10)">
        <rect width="206" height="420" rx="26" fill="#2b2d2a" />
        <rect x="8" y="8" width="190" height="404" rx="19" fill={WHITE} />
        <Brand x={24} y={42} width={158} size={18} name={name} />
        <rect x="8" y="56" width="190" height="6" fill={LINE} />
        <g key={seconds}>
          <rect x="8" y="56" width="190" height="6" fill={GOLD} className={s.progress} style={takes} />
          <rect x="8" y="62" width="190" height="248" fill={MIST} />
          <g className={s.load} style={takes}>
            <Shot photo="seo/bunch" x={8} y={62} w={190} h={248} />
          </g>
        </g>
        <text x="24" y="340" fontSize="19" className={k.head}>
          Sunflowers, $12
        </text>
        <Button x={24} y={354} w={158} h={42} label="Order" />
      </g>
      {PEOPLE.map((who, i) => {
        const here = LEAVE.indexOf(i) >= 12 - stayed;
        return (
          <g key={who} transform={`translate(${216 + (i % 4) * 97} ${10 + Math.floor(i / 3.999) * 113})`}>
            <Shot photo={who} w={93} h={109} />
            <rect width="93" height="109" fill={INK} className={s.fade} style={{ opacity: here ? 0 : 0.8 }} />
          </g>
        );
      })}
      <rect x="216" y="352" width="384" height="78" fill={stayed > 9 ? GOLD : WHITE} className={k.tint} />
      <text x="234" y="404" fontSize="42" className={k.head}>
        {stayed} of 12
      </text>
      <text fontSize="17" className={k.plain}>
        <Lines x={412} y={386} gap={22} lines={['people are', 'still waiting']} />
      </text>
    </Board>
  );
};

/* ---- Map: who comes up when someone is nearby ---- */

const MapScreen: React.FC<{ listing: Listing; name: string }> = ({ listing, name }) => (
  <>
    <svg y="10" width="600" height="420" viewBox="0 0 600 420">
      <rect width="600" height="420" fill="#e4e1d9" />
      {/* Park, river, then streets */}
      <path d="M0 0H150L120 128H0z" fill="#cfcabd" />
      <path d="M430 -10C400 90 520 150 470 260S560 380 540 430" stroke="#bdb8ab" strokeWidth="38" fill="none" />
      <g stroke={WHITE} fill="none">
        <path d="M-10 150L610 96M-10 300L610 262M178 -10L120 430M352 -10L330 430" strokeWidth="17" />
        <path d="M-10 226L345 196M246 -10L226 430M340 184L610 178M60 140L30 430M350 350L610 340M-10 372L330 362M440 110L428 430" strokeWidth="8" />
      </g>
      <g fontSize="14" className={k.soft}>
        <text transform="translate(18 144) rotate(-5)">Station Road</text>
        <text transform="translate(20 294) rotate(-3.5)">Temple Street</text>
        <text x="30" y="60">
          Rose Park
        </text>
      </g>
      {[
        [66, 208],
        [292, 350],
        [292, 74],
      ].map(([x, y]) => (
        <Pin key={x + y} x={x} y={y} size={0.85} fill="#7a776f" />
      ))}
      {listing === 'full' && <path d="M88 366L128 366L140 290L228 284L232 206" pathLength={1} stroke={INK} strokeWidth="6" fill="none" className={s.route} />}
      <circle cx="88" cy="366" r="25" fill={GOLD} />
      <clipPath id="seo-asha">
        <circle cx="88" cy="366" r="21" />
      </clipPath>
      <g clipPath="url(#seo-asha)">
        <Shot photo="seo/girl" x={8} y={281} w={170} h={255} />
      </g>
      {listing !== 'none' && (
        <g key={listing} className={k.popped} style={vars({ '--delay': '0.2s', '--from': '50% 100%' })}>
          <Pin x={232} y={202} size={listing === 'full' ? 2.3 : 1.2} fill={listing === 'full' ? GOLD : INK} dot={listing === 'full' ? INK : WHITE} />
        </g>
      )}
    </svg>
    <g key={`${listing}-card`} className={k.dealt} style={delay(0.35)}>
      <rect x="352" y="26" width="232" height="388" fill={listing === 'none' ? INK : WHITE} />
      {listing === 'none' && (
        <>
          <Shot photo="seo/girl" x={352} y={26} w={232} h={210} at="xMidYMin" />
          <text fontSize="25" fill={WHITE} className={k.head}>
            <Lines x={370} y={276} gap={28} lines={['Asha is two', 'streets away']} />
          </text>
          <text fontSize="17" fill={WHITE} className={k.plain}>
            <Lines x={370} y={336} gap={24} lines={['The map shows her', 'three other florists,', 'so she goes there.']} />
          </text>
        </>
      )}
      {listing === 'basic' && (
        <>
          <rect x="352" y="26" width="232" height="150" fill={MIST} />
          <text x="468" y="107" textAnchor="middle" fontSize="17" className={k.soft}>
            No photos yet
          </text>
          <Brand x={370} y={212} width={196} size={24} name={name} />
          <text fontSize="17" className={k.plain}>
            <Lines x={370} y={240} gap={26} lines={['Florist', 'No reviews', 'Hours not listed']} />
          </text>
          <path d="M370 312H566" stroke={LINE} strokeWidth="2" />
          <text fontSize="21" className={k.head}>
            <Lines x={370} y={346} gap={26} lines={['Is it even open?', 'Asha isn’t sure.']} />
          </text>
        </>
      )}
      {listing === 'full' && (
        <>
          <Shot photo="seo/stall" x={352} y={26} w={232} h={166} />
          <Brand x={370} y={226} width={196} size={24} name={name} />
          <text x="370" y="254" fontSize="17" className={k.head}>
            4.8
          </text>
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} className={k.popped} style={delay(0.7 + i * 0.08)}>
              <Star x={410 + i * 19} y={248} r={9} />
            </g>
          ))}
          <text x="566" y="254" textAnchor="end" fontSize="16" className={k.plain}>
            126
          </text>
          <text fontSize="17" className={k.plain}>
            <Lines x={370} y={282} gap={25} lines={['Open until 8 pm', '4 minutes on foot']} />
          </text>
          <Button x={370} y={326} w={196} h={42} label="Directions" gold />
          <text x="468" y="396" textAnchor="middle" fontSize="18" className={`${k.head} ${k.number}`} style={delay(1.6)}>
            Asha’s on her way
          </text>
        </>
      )}
    </g>
  </>
);

export const MapScene: React.FC<SceneProps & { listing: Listing }> = ({ listing, name, ...scene }) => (
  <Board {...scene} play="">
    <MapScreen listing={listing} name={name} />
  </Board>
);

/* ---- Trust: who recommends the shop ---- */

const JUNK = ['CHEAP WATCHES 4U', 'Win Big Slots', 'best links best links', 'Free Phone Click', 'Loans Loans Loans', 'Miracle Hair Oil', 'CHEAP FLOWERS LINK', 'Hot Deals 9999', 'Lucky Lotto Tips', 'buy followers now'];

const Article: React.FC<{ site: string; kind: string; title: string[]; photo: string; at?: string; before: string[]; after: string[]; name: string }> = ({ site, kind, title, photo, at, before, after, name }) => {
  const y = 178 + before.length * 25;
  const em = Math.min(18, 262 / (Array.from(name).length * 0.66));
  return (
    <>
      <rect y="10" width="600" height="328" fill={WHITE} />
      <Shot photo={photo} x={0} y={10} w={268} h={328} at={at} />
      <text x="290" y="44" fontSize="18" className={k.head}>
        {site}
      </text>
      <text x="580" y="44" textAnchor="end" fontSize="16" className={k.soft}>
        {kind}
      </text>
      <path d="M290 58H580" stroke={INK} strokeWidth="2.5" />
      <text fontSize="26" className={k.head}>
        <Lines x={290} y={96} gap={29} lines={title} />
      </text>
      <text fontSize="17" className={k.plain}>
        <Lines x={290} y={174} gap={25} lines={before} />
        <Lines x={290} y={y + 34} gap={25} lines={after} />
      </text>
      {/* The link itself */}
      <rect x="284" y={y - 13} width={Array.from(name).length * em * 0.55 + 14} height="29" fill={GOLD} className={k.bar} style={delay(0.7)} />
      <text x="291" y={y + 7} fontSize={em} textDecoration="underline" className={k.head}>
        {name}
      </text>
    </>
  );
};

export const TrustScene: React.FC<SceneProps & { mention: Mention }> = ({ mention, name, ...scene }) => {
  const { verdict, why, from, to } = MENTIONS.find(({ id }) => id === mention) ?? MENTIONS[0];
  const bad = mention === 'paid';
  return (
    <Board {...scene} play={mention}>
      <g className={k.arrive}>
        {bad &&
          JUNK.map((title, i) => (
            <g key={title} transform={`translate(${(i % 2) * 302} ${10 + Math.floor(i / 2) * 66})`}>
              <rect width="298" height="62" fill={i % 3 === 1 ? '#8d897f' : i % 3 === 2 ? '#5d5a53' : '#cbc7bd'} />
              <text x="16" y="28" fontSize="19" fill={i % 3 ? WHITE : INK} style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontStyle: i % 2 ? 'italic' : undefined }}>
                {title}
              </text>
              <text x="16" y="49" fontSize="15" fill={i % 3 ? WHITE : INK} textDecoration="underline">
                flowers flowers flowers
              </text>
            </g>
          ))}
        {mention === 'blog' && (
          <Article
            site="Just Married"
            kind="Real weddings"
            title={['Priti and Rohan’s', 'garden wedding']}
            photo="seo/wedding"
            at="xMidYMid"
            before={['Everyone asked about the', 'garlands. They came from']}
            after={['who strung all forty of them', 'that same morning.']}
            name={name}
          />
        )}
        {mention === 'paper' && (
          <Article
            site="The Town Times"
            kind="Local"
            title={['He sells a million', 'marigolds a year']}
            photo="seo/florist"
            at="xMidYMax"
            before={['He starts at four, before the', 'buses do. By six,']}
            after={['has flowers piled to the roof', 'and a queue at the door.']}
            name={name}
          />
        )}
      </g>
      <g className={k.dealt} style={delay(0.9)}>
        <rect y="346" width="600" height="84" fill={bad ? COAL : GOLD} />
        <text x="20" y="384" fontSize="24" fill={bad ? WHITE : INK} className={k.head}>
          {verdict}
        </text>
        <text x="21" y="410" fontSize="17" fill={bad ? WHITE : INK} className={k.plain}>
          {why}
        </text>
        <text x="418" y="400" textAnchor="end" fontSize="24" fill={bad ? WHITE : INK} className={k.head}>
          {from}
        </text>
        <path d="M430 392H458M449 383L458 392L449 401" stroke={bad ? WHITE : INK} strokeWidth="3.5" fill="none" />
        <text x="470" y="405" fontSize="38" fill={bad ? WHITE : INK} className={`${k.head} ${k.number}`} style={delay(1.3)}>
          {to}
        </text>
      </g>
    </Board>
  );
};

/* ---- Results: the shop climbs, month by month ---- */

const RIVALS = [
  { name: 'City Blooms', photo: 'seo/peonies' },
  { name: 'Rose & Co', photo: 'seo/rose' },
  { name: 'Flower Hall', photo: 'seo/vase' },
  { name: 'Stem Street', photo: 'seo/seller' },
];
const SLOT = 70;

const Ranking: React.FC<{ month: Month; name: string }> = ({ month, name }) => {
  const { label, place, visits, orders } = MONTHS.find(({ id }) => id === month) ?? MONTHS[0];
  const rows = [
    ...RIVALS.map((rival, i) => ({ ...rival, at: i + 1 < place ? i : i + 1, ours: false })),
    { name, photo: 'seo/bunch', at: place - 1, ours: true },
  ];
  return (
    <>
      <rect y="10" width="372" height="420" fill={WHITE} />
      <text x="18" y="49" fontSize="22" className={k.head}>
        “birthday flowers”
      </text>
      {rows.map(({ name: who, photo, at, ours }) => (
        <g key={photo} className={s.row} style={{ transform: `translateY(${68 + at * (SLOT + 1.5)}px)` }}>
          <rect x="10" width="352" height={SLOT} fill={ours ? GOLD : MIST} />
          <Shot photo={photo} x={10} w={SLOT} />
          <Brand x={96} y={SLOT / 2 + 8} width={206} size={22} name={who} />
          <text x="346" y={SLOT / 2 + 11} textAnchor="end" fontSize="30" className={k.head}>
            {at + 1}
          </text>
        </g>
      ))}
      <rect x="380" y="10" width="220" height="420" fill={INK} />
      <text x="398" y="48" fontSize="20" fill={WHITE} className={k.plain}>
        {label}
      </text>
      <g key={month} className={k.number}>
        <text x="397" y="112" fontSize="52" fill={GOLD} className={k.head}>
          {count(visits)}
        </text>
        <text x="398" y="138" fontSize="17" fill={WHITE} className={k.plain}>
          visits from searches
        </text>
        <text x="397" y="196" fontSize="52" fill={GOLD} className={k.head}>
          {orders}
        </text>
        <text x="398" y="222" fontSize="17" fill={WHITE} className={k.plain}>
          orders
        </text>
      </g>
      <Shot photo="seo/wrapped" x={380} y={244} w={220} h={186} />
    </>
  );
};

export const ResultsScene: React.FC<SceneProps & { month: Month }> = ({ month, name, ...scene }) => (
  <Board {...scene} play="">
    <Ranking month={month} name={name} />
  </Board>
);

/* ---- What you get ---- */

const CHECKS = [
  { found: '3 broken links', did: 'Mended' },
  { found: '2 slow pages', did: 'Open in 1 second' },
  { found: '14 photos with no words', did: 'Described' },
  { found: 'No page for weddings', did: 'Written' },
];

const CheckUp: React.FC = () => (
  <>
    <g className={k.arrive}>
      <Shot photo="seo/garlands" x={0} y={10} w={214} h={420} at="xMinYMid" />
    </g>
    {CHECKS.map(({ found, did }, i) => (
      <g key={found} transform={`translate(222 ${10 + i * 106})`}>
        <g className={k.dealt} style={delay(0.15 + i * 0.15)}>
          <rect width="378" height="102" fill={WHITE} />
          <text x="20" y="46" fontSize="22" className={k.head}>
            {found}
          </text>
          <text x="20" y="74" fontSize="18" className={k.plain}>
            {did}
          </text>
          <Tick x={342} y={51} r={18} className={k.stamp} />
        </g>
      </g>
    ))}
  </>
);

const PAGES = [
  { photo: 'seo/bunch', title: ['Birthday', 'flowers'], looks: 900 },
  { photo: 'seo/wedding', title: ['Wedding', 'garlands'], looks: 1200 },
  { photo: 'seo/roses', title: ['Same-day', 'roses'], looks: 700 },
];

const Pages: React.FC<{ name: string }> = ({ name }) => (
  <>
    {PAGES.map(({ photo, title, looks }, i) => (
      <g key={photo} transform={`translate(${i * 203} 10)`}>
        <g className={k.dealt} style={delay(i * 0.15)}>
          <rect width="194" height="420" fill={WHITE} />
          <Brand x={14} y={27} width={166} size={15} name={name} />
          <Shot photo={photo} x={0} y={42} w={194} h={216} />
          <text fontSize="26" className={k.head}>
            <Lines x={14} y={292} gap={28} lines={title} />
          </text>
          <rect y="342" width="194" height="78" fill={GOLD} />
          <text x="14" y="376" fontSize="26" className={k.head}>
            {count(looks)}
          </text>
          <text x="15" y="401" fontSize="16" className={k.plain}>
            searches a month
          </text>
        </g>
      </g>
    ))}
  </>
);

export const IncludedScene: React.FC<SceneProps & { open: Delivery }> = ({ name, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'check' && <CheckUp />}
    {open === 'pages' && <Pages name={name} />}
    {open === 'listing' && <MapScreen listing="full" name={name} />}
    {open === 'report' && <Ranking month="six" name={name} />}
  </Board>
);
