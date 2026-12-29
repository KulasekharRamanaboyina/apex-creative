'use client';

import React from 'react';
import { Scene } from '../story/Scene';
import { fitLines, toLines } from '../story/lines';
import {
  MOMENTS,
  NAMES,
  type Delivery,
  type Mess,
  type Moment,
  type Side,
  type Source,
  type Stage,
  type View,
  type Who,
} from './content';
import { App, Brand, Button, Count, Door, DoorPhoto, GOLD, INK, IconMark, JobCard, JobsPage, LINE, MIST, PersonRow, Photo, Tick, Tile, WHITE, fromOf, vars, type Icon } from './Pieces';
import s from './Crm.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
  name: string;
}

/** A new `play` starts the scene over. */
const Board: React.FC<Omit<SceneProps, 'name'> & { play: string; children: React.ReactNode }> = ({ on, playing, play, children }) => (
  <Scene on={on} className={s.scene}>
    <div>
      <svg key={`${on}-${play}`} viewBox="0 0 600 440" className={s.board} data-playing={playing}>
        {children}
      </svg>
    </div>
  </Scene>
);

const delay = (seconds: number) => vars({ '--delay': `${seconds}s` });

/* ---- Catch: wherever they ask, they land on the same list ---- */

const EARLIER: { who: Who; source: Source; when: string }[] = [
  { who: 'kofi', source: 'phone', when: '9 min' },
  { who: 'ines', source: 'ad', when: '40 min' },
  { who: 'tom', source: 'website', when: '2 hrs' },
  { who: 'june', source: 'email', when: '3 hrs' },
];

/** Where Maya got in touch, 230 wide. */
const Asking: React.FC<{ source: Source; name: string }> = ({ source, name }) => {
  if (source === 'website')
    return (
      <g className={s.arrive}>
        <rect y="10" width="230" height="420" fill={WHITE} />
        <rect y="10" width="230" height="24" fill="#d3cfc6" />
        {[14, 28, 42].map((x) => (
          <circle key={x} cx={x} cy="22" r="4" />
        ))}
        <DoorPhoto x={0} y={34} w={230} h={132} />
        <Brand x={18} y={200} width={194} size={25} name={name} />
        {['Maya', 'My front door'].map((text, i) => (
          <g key={text}>
            <text x="18" y={226 + i * 70} fontSize="15" className={s.plain}>
              {i ? 'What needs painting?' : 'Your name'}
            </text>
            <rect x="18" y={234 + i * 70} width="194" height="38" fill={MIST} />
            <text x="29" y={259 + i * 70} fontSize="18" className={`${s.head} ${s.typed}`} style={delay(0.2 + i * 0.3)}>
              {text}
            </text>
          </g>
        ))}
        <Button x={18} y={362} w={194} h={48} label="Send" />
      </g>
    );
  if (source === 'ad')
    return (
      <g className={s.arrive}>
        <rect y="10" width="230" height="420" fill={WHITE} />
        <Brand x={18} y={42} width={194} size={20} name={name} />
        <DoorPhoto x={0} y={58} w={230} h={246} />
        <text x="18" y="341" fontSize="25" className={s.head}>
          Hello, new door
        </text>
        <Button x={18} y={362} w={194} h={48} label="Get a price" gold />
      </g>
    );
  if (source === 'email')
    return (
      <g className={s.arrive}>
        <path d="M0 226L115 136L230 226V396H0z" fill="#d3cfc6" />
        <g className={s.letter}>
          <rect x="16" y="56" width="198" height="260" fill={WHITE} />
          <Photo who="maya" x={34} y={74} w={46} />
          <text x="92" y="95" fontSize="21" className={s.head}>
            Maya
          </text>
          <text x="92" y="114" fontSize="14.5" className={s.soft}>
            To {name.length > 12 ? 'you' : name}
          </text>
          {['Hi there! Could you', 'paint my front door?'].map((text, i) => (
            <text key={text} x="34" y={155 + i * 25} fontSize="16.5" className={s.plain}>
              {text}
            </text>
          ))}
          <text x="34" y="205" fontSize="16.5" className={s.plain}>
            Yellow, please.
          </text>
        </g>
        <path d="M0 226L115 312L230 226V396H0z" fill={WHITE} />
        <path d="M0 226L115 312L230 226" fill="none" stroke={INK} strokeWidth="3" />
      </g>
    );
  return (
    <g className={s.arrive}>
      <g className={s.ringing}>
        <rect x="4" y="10" width="222" height="420" rx="26" fill={WHITE} />
        <rect x="13" y="32" width="204" height="376" fill={INK} />
        <Photo who="maya" x={13} y={32} w={204} h={236} bg={GOLD} span={440} />
        <text x="115" y="306" textAnchor="middle" fontSize="32" fill={WHITE} className={s.head}>
          Maya
        </text>
        <text x="115" y="328" textAnchor="middle" fontSize="16" fill={WHITE} className={s.plain}>
          is calling you
        </text>
        <circle cx="70" cy="368" r="24" fill="#2b2d2a" />
        <path d="M62 360l16 16m0 -16l-16 16" stroke={WHITE} strokeWidth="4" />
        <Tick x={160} y={368} r={24} />
      </g>
    </g>
  );
};

export const CatchScene: React.FC<SceneProps & { source: Source }> = ({ name, source, ...scene }) => (
  <Board {...scene} play={source}>
    <Asking source={source} name={name} />
    <App x={262} w={338} menu="gold" page="people" title="New today" name={name} aside={<Count x={292} n={5} className={s.number} />}>
      {EARLIER.map(({ who, source: from, when }, i) => (
        <g key={who} transform={`translate(48 ${127 + i * 73})`}>
          <g className={s.pushed}>
            <PersonRow who={who} source={from} line={fromOf(from)} when={when} />
          </g>
        </g>
      ))}
      <g transform="translate(48 54)">
        <g className={s.caught}>
          <PersonRow who="maya" source={source} line={fromOf(source)} when="Now" on />
        </g>
      </g>
    </App>
  </Board>
);

/* ---- Know: everything about them on one page ---- */

const DETAILS: { icon: Icon; label: string; value: string }[] = [
  { icon: 'brush', label: 'Wants', value: 'A yellow front door' },
  { icon: 'pin', label: 'Lives at', value: '12 Hill Street' },
  { icon: 'phone', label: 'Call', value: '555 0142' },
  { icon: 'website', label: 'Found you on', value: 'Your website' },
];
const TABS: { id: Side; label: string }[] = [
  { id: 'who', label: 'Details' },
  { id: 'said', label: 'Messages' },
  { id: 'next', label: 'To do' },
];
const TODO = [
  { what: 'Say hello', when: 'Done on Monday' },
  { what: 'Send a price', when: 'Today, by 4 pm' },
  { what: 'Pick a day', when: 'Friday looks good' },
];

export const KnowScene: React.FC<SceneProps & { side: Side }> = ({ name, side, ...scene }) => (
  <Board {...scene} play="">
    <App menu="ink" page="person" title="Customer" name={name}>
      <Photo who="maya" x={48} y={54} w={204} h={206} bg={GOLD} span={432} />
      <text x="66" y="301" fontSize="38" className={s.head}>
        Maya
      </text>
      <text x="67" y="324" fontSize="16" className={s.soft}>
        Asked on Monday
      </text>
      <Button x={66} y={346} w={86} h={44} label="Call" />
      <Button x={160} y={346} w={78} h={44} label="Write" gold />
      <path d="M252 54V420M252 104H600" stroke={LINE} strokeWidth="2" />
      {TABS.map(({ id, label }, i) => (
        <text key={id} x={274 + [0, 86, 190][i]} y="85" fontSize="17" className={id === side ? s.head : s.soft}>
          {label}
        </text>
      ))}
      <rect
        x="0"
        y="101"
        width="100"
        height="5"
        fill={GOLD}
        className={s.moving}
        style={{ transform: { who: 'translateX(274px) scaleX(0.62)', said: 'translateX(360px) scaleX(0.84)', next: 'translateX(464px) scaleX(0.5)' }[side] }}
      />
      <g key={side}>
        {side === 'who' &&
          DETAILS.map(({ icon, label, value }, i) => (
            <g key={label} className={s.dealt} style={delay(i * 0.08)}>
              <Tile icon={icon} x={274} y={122 + i * 73} size={48} bg={i ? MIST : GOLD} />
              <text x="338" y={141 + i * 73} fontSize="15.5" className={s.soft}>
                {label}
              </text>
              <text x="338" y={165 + i * 73} fontSize="21" className={s.head}>
                {value}
              </text>
            </g>
          ))}
        {side === 'said' && (
          <>
            <g className={s.dealt}>
              <Photo who="maya" x={274} y={124} w={40} />
              <rect x="324" y="124" width="190" height="64" fill={MIST} />
              <g fontSize="17" className={s.plain}>
                <text x="338" y="150">Can you paint my</text>
                <text x="338" y="173">front door yellow?</text>
              </g>
            </g>
            <g className={s.dealt} style={delay(0.35)}>
              <rect x="360" y="200" width="222" height="64" fill={INK} />
              <g fontSize="17" fill={WHITE} className={s.plain}>
                <text x="374" y="226">Yes! We’ll call you</text>
                <text x="374" y="249">this afternoon.</text>
              </g>
            </g>
            <g className={s.dealt} style={delay(0.8)}>
              <rect x="274" y="284" width="308" height="114" fill={GOLD} />
              <IconMark icon="phone" x={298} y={312} scale={0.95} />
              <text x="316" y="318" fontSize="18" className={s.head}>
                Notes from the call
              </text>
              <g fontSize="17" className={s.plain}>
                <text x="290" y="350">Friendly dog called Biscuit.</text>
                <text x="290" y="376">Ring the bell twice.</text>
              </g>
            </g>
          </>
        )}
        {side === 'next' && (
          <>
            {TODO.map(({ what, when }, i) => (
              <g key={what} className={s.dealt} style={delay(i * 0.12)}>
                <rect x="274" y={124 + i * 76} width="308" height="66" fill={i === 1 ? GOLD : MIST} />
                {i ? (
                  <rect x="291" y={144 + i * 76} width="26" height="26" fill={WHITE} stroke={INK} strokeWidth="2.5" />
                ) : (
                  <>
                    <rect x="290" y="143" width="28" height="28" />
                    <IconMark icon="tick" x={304} y={157} stroke={WHITE} />
                  </>
                )}
                <text x="334" y={153 + i * 76} fontSize="20" className={s.head}>
                  {what}
                </text>
                <text x="334" y={174 + i * 76} fontSize="15.5" className={i === 1 ? s.plain : s.soft}>
                  {when}
                </text>
              </g>
            ))}
            <text x="274" y="380" fontSize="15.5" className={s.soft}>
              1 of 3 done
            </text>
            <rect x="274" y="390" width="308" height="8" fill={LINE} />
            <rect x="274" y="390" width="103" height="8" className={s.bar} style={delay(0.3)} />
          </>
        )}
      </g>
    </App>
  </Board>
);

/* ---- Move ---- */

export const MoveScene: React.FC<SceneProps & { stage: Stage; onStage: (stage: Stage) => void }> = ({ name, stage, onStage, ...scene }) => (
  <Board {...scene} play="">
    <App menu="gold" page="jobs" title="Jobs" name={name}>
      <JobsPage stage={stage} onStage={onStage} />
    </App>
  </Board>
);

/* ---- Nudge: when this happens, wait a bit, send that ---- */

const TALK: Record<Moment, { us: boolean; lines: string[] }[]> = {
  asks: [
    { us: false, lines: ['Can you paint my', 'front door?'] },
    { us: true, lines: ['Hi Maya! We’d love', 'to. When can we', 'call you?'] },
  ],
  quiet: [
    { us: true, lines: ['Hi Maya, still', 'dreaming of a', 'yellow door?'] },
    { us: false, lines: ['Yes! Is Friday ok?'] },
  ],
  happy: [
    { us: true, lines: ['How’s the door?', 'We’d love to hear', 'what you think.'] },
    { us: false, lines: ['Best door on', 'the street!'] },
  ],
};
const WHEN_ICON: Record<Moment, Icon> = { asks: 'chat', quiet: 'phone', happy: 'brush' };

export const NudgeScene: React.FC<SceneProps & { moment: Moment }> = ({ name, moment, ...scene }) => {
  const { when, wait, send } = MOMENTS.find((m) => m.id === moment)!;
  const talk = TALK[moment];
  const tops = [96, 96 + talk[0].lines.length * 24 + 38];
  return (
    <Board {...scene} play={moment}>
      <App w={350} menu="ink" page="messages" title="Follow-ups" name={name} aside={<></>}>
        {(
          [
            { label: 'When', text: when, icon: WHEN_ICON[moment] },
            { label: 'Wait', text: wait, icon: 'clock' },
            { label: 'Then send', text: send, icon: 'send' },
          ] as const
        ).map(({ label, text, icon }, i) => (
          <React.Fragment key={label}>
            {i > 0 && <path d={`M96 ${44 + i * 116}V${72 + i * 116}`} className={s.link} style={delay(i * 0.7 - 0.2)} />}
            <g className={s.dealt} style={delay(i * 0.7)}>
              <rect x="64" y={72 + i * 116} width="270" height="88" fill={i === 2 ? GOLD : MIST} />
              <Tile icon={icon} x={76} y={92 + i * 116} size={46} bg={i === 2 ? INK : WHITE} stroke={i === 2 ? WHITE : INK} />
              <text x="136" y={110 + i * 116} fontSize="15.5" className={i === 2 ? s.plain : s.soft}>
                {label}
              </text>
              <text x="136" y={135 + i * 116} fontSize="21" className={s.head}>
                {text}
              </text>
            </g>
          </React.Fragment>
        ))}
      </App>
      <rect x="374" y="10" width="226" height="420" rx="26" fill={INK} />
      <rect x="383" y="32" width="208" height="376" fill={WHITE} />
      <rect x="383" y="32" width="208" height="50" fill={MIST} />
      <rect x="393" y="41" width="32" height="32" fill={GOLD} />
      <text x="409" y="64.5" textAnchor="middle" fontSize="20" className={s.head}>
        {Array.from(name)[0]?.toUpperCase()}
      </text>
      <Brand x={435} y={63} width={146} size={18} name={name} />
      {talk.map(({ us, lines }, i) => {
        // Ours goes out when the third block lands; Maya's answer follows it
        const at = us ? 1.7 : i ? 2.6 : 0.2;
        const x = us ? 405 : 393;
        return (
          <g key={i} className={s.popped} style={vars({ '--delay': `${at}s`, '--from': us ? '100% 100%' : '0% 100%' })}>
            <rect x={x} y={tops[i]} width="176" height={lines.length * 24 + 24} rx="14" fill={us ? GOLD : LINE} />
            {lines.map((line, n) => (
              <text key={line} x={x + 13} y={tops[i] + 30 + n * 24} fontSize="17" className={s.plain}>
                {line}
              </text>
            ))}
          </g>
        );
      })}
      {moment === 'happy' && (
        <g className={s.popped} style={delay(3)}>
          {Array.from({ length: 5 }, (_, i) => (
            <path
              key={i}
              transform={`translate(${412 + i * 37} 324)`}
              d="M0 -17l5 11 12 1.5 -9 8 2.5 12 -10.5 -6 -10.5 6 2.5 -12 -9 -8 12 -1.5z"
              fill={GOLD}
              stroke={INK}
              strokeWidth="2"
            />
          ))}
        </g>
      )}
      <rect x="394" y="362" width="186" height="34" rx="17" fill={WHITE} stroke="#d3cfc6" strokeWidth="2" />
      <IconMark icon="send" x={562} y={379} scale={0.7} />
    </Board>
  );
};

/* ---- Switch: out of the mess, one card each ---- */

const CELLS = [
  ['maya', 'door??'],
  ['Tom', 'asked'],
  ['Maya H', '#REF!'],
  ['priya', 'call'],
  ['MAYA', 'yellow'],
  ['tom', 'paid?'],
  ['June', ''],
];
const MAILS = ['Front door', 'Re: Front door', 'Invoice??', 'Re: Re: price', 'Hi, it’s Maya', 'Did you see this'];
const NOTES = ['Maya, yellow door', 'Call Tom!!', 'Maya again', 'June, 2 doors?', 'Priya, Thurs', 'Maya = Hill St'];

/** Where the customers were before, 232 wide. */
const Clutter: React.FC<{ mess: Mess }> = ({ mess }) => {
  if (mess === 'sheet')
    return (
      <g className={s.arrive}>
        <rect y="10" width="232" height="420" fill={WHITE} />
        <text x="14" y="40" fontSize="17" className={s.head}>
          customers_NEW_v7
        </text>
        <rect y="56" width="232" height="26" fill="#d3cfc6" />
        <rect y="56" width="30" height="374" fill={LINE} />
        <g fontSize="14.5" textAnchor="middle" className={s.plain}>
          <text x="80" y="74">A</text>
          <text x="181" y="74">B</text>
        </g>
        {CELLS.map(([who, note], i) => {
          const y = 82 + i * 49.7;
          return (
            <g key={who} fontSize="18" className={s.plain}>
              {who.toLowerCase().startsWith('maya') && <rect x="30" y={y} width="202" height="49.7" fill={GOLD} className={s.bar} style={delay(0.5 + i * 0.1)} />}
              <text x="15" y={y + 31} textAnchor="middle" fontSize="14.5">
                {i + 1}
              </text>
              <text x="41" y={y + 32}>{who}</text>
              <text x="142" y={y + 32}>{note}</text>
              <path d={`M0 ${y}H232`} stroke="#c9c5bb" strokeWidth="1.5" />
            </g>
          );
        })}
        <path d="M30 56V430M131 56V430" stroke="#c9c5bb" strokeWidth="1.5" />
      </g>
    );
  if (mess === 'inbox')
    return (
      <>
        {MAILS.map((text, i) => (
          <g key={text} transform={`translate(${[0, 14, 4, 16, 6, 12][i]} ${12 + i * 68})`}>
            <g className={s.dealt} style={delay(i * 0.07)}>
              <rect width="216" height="78" fill={/door|Maya/i.test(text) ? GOLD : WHITE} stroke="#0b0c0b" strokeWidth="4" />
              <IconMark icon="email" x={24} y={34} />
              <text x="46" y="32" fontSize="18.5" className={s.head}>
                {text}
              </text>
              <rect x="46" y="44" width={[130, 96, 112, 120, 90, 108][i]} height="6" opacity="0.18" />
            </g>
          </g>
        ))}
      </>
    );
  return (
    <g className={s.arrive}>
      <g transform="rotate(-3 116 220)">
        <rect x="6" y="18" width="220" height="404" fill={WHITE} />
        <rect x="6" y="18" width="220" height="28" fill="#d3cfc6" />
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={25 + i * 26} cy="32" r="5" />
        ))}
        {NOTES.map((text, i) => (
          <g key={text}>
            {text.startsWith('Maya') && <rect x="16" y={66 + i * 59} width="198" height="34" fill={GOLD} className={s.bar} style={delay(0.5 + i * 0.1)} />}
            <text x="23" y={90 + i * 59} fontSize="21" fontStyle="italic" className={s.plain}>
              {text}
            </text>
            <path d={`M16 ${103 + i * 59}H214`} stroke="#c9c5bb" strokeWidth="1.5" />
          </g>
        ))}
        <path d="M20 143L146 140" stroke={INK} strokeWidth="3" />
      </g>
    </g>
  );
};

const TIDY: { who: Who; line: string }[] = [
  { who: 'maya', line: 'Was in there 3 times' },
  { who: 'tom', line: 'Asked last week' },
  { who: 'priya', line: 'Call on Thursday' },
  { who: 'june', line: 'Wants two doors' },
  { who: 'kofi', line: 'Loves the new door' },
];

export const SwitchScene: React.FC<SceneProps & { mess: Mess }> = ({ name, mess, ...scene }) => (
  <Board {...scene} play={mess}>
    <Clutter mess={mess} />
    <App x={262} w={338} menu="gold" page="people" title="Everyone" name={name} aside={<></>}>
      {TIDY.map(({ who, line }, i) => (
        <g key={who} transform={`translate(48 ${54 + i * 73})`}>
          <g className={s.dealt} style={delay(1 + i * 0.15)}>
            <PersonRow who={who} line={line} on={i === 0}>
              <Tick x={264} y={i ? 36 : 28} r={11} bg={i ? LINE : INK} fg={i ? INK : WHITE} />
            </PersonRow>
          </g>
        </g>
      ))}
    </App>
    <g className={s.popped} style={delay(0.8)}>
      <circle cx="247" cy="220" r="23" fill={WHITE} stroke="#0b0c0b" strokeWidth="6" />
      <path d="M238 220h17m-7 -7.5l7.5 7.5 -7.5 7.5" fill="none" stroke={INK} strokeWidth="3.5" />
    </g>
  </Board>
);

/* ---- See: how it's going, at a glance ---- */

const TILES: { id: View; number: string; label: string }[] = [
  { id: 'week', number: '15', label: 'doors booked' },
  { id: 'from', number: '27', label: 'new people' },
  { id: 'waiting', number: '3', label: 'to call today' },
];
const DAYS = [
  { day: 'Mon', doors: 2 },
  { day: 'Tue', doors: 3 },
  { day: 'Wed', doors: 1 },
  { day: 'Thu', doors: 4 },
  { day: 'Fri', doors: 5 },
];
const FOUND: { icon: Icon; from: string; people: number }[] = [
  { icon: 'website', from: 'Website', people: 12 },
  { icon: 'phone', from: 'Phone', people: 7 },
  { icon: 'ad', from: 'Ads', people: 5 },
  { icon: 'email', from: 'Email', people: 3 },
];
const WAITING: { who: Who; line: string }[] = [
  { who: 'omar', line: 'Waiting 2 days' },
  { who: 'nina', line: 'Waiting since Monday' },
  { who: 'priya', line: 'Asked this morning' },
];

export const SeeScene: React.FC<SceneProps & { view: View }> = ({ name, view, ...scene }) => (
  <Board {...scene} play="">
    <App menu="ink" page="numbers" title="This week" name={name}>
      {TILES.map(({ id, number, label }, i) => (
        <g key={id} transform={`translate(${64 + i * 176} 70)`}>
          <rect width="168" height="66" fill={id === view ? GOLD : MIST} className={s.tint} />
          <text x="13" y="45" fontSize="35" className={s.head}>
            {number}
          </text>
          <text x={number.length > 1 ? 57 : 41} y="43" fontSize="15.5" className={s.plain}>
            {label}
          </text>
        </g>
      ))}
      <g key={view}>
        {view === 'week' && (
          <>
            {DAYS.map(({ day, doors }, i) => (
              <g key={day}>
                {Array.from({ length: doors }, (_, n) => (
                  <g key={n} className={s.dealt} style={delay(i * 0.1 + n * 0.08)}>
                    <Door x={98 + i * 104} y={337 - n * 46.5} w={30} fill={i === 4 ? GOLD : INK} lines={i === 4 ? INK : WHITE} />
                  </g>
                ))}
                <text x={113 + i * 104} y="404" textAnchor="middle" fontSize="17" className={i === 4 ? s.head : s.plain}>
                  {day}
                </text>
              </g>
            ))}
            <path d="M64 382H584" stroke={INK} strokeWidth="3" />
          </>
        )}
        {view === 'from' &&
          FOUND.map(({ icon, from, people }, i) => (
            <g key={from}>
              <Tile icon={icon} x={64} y={155 + i * 64} size={46} bg={MIST} />
              <text x="122" y={184 + i * 64} fontSize="18" className={s.head}>
                {from}
              </text>
              <rect x="212" y={155 + i * 64} width={people * 27} height="46" fill={i ? '#d3cfc6' : GOLD} className={s.bar} style={delay(i * 0.1)} />
              <text x={223 + people * 27} y={186 + i * 64} fontSize="22" className={`${s.head} ${s.number}`} style={delay(0.5 + i * 0.1)}>
                {people}
              </text>
            </g>
          ))}
        {view === 'waiting' &&
          WAITING.map(({ who, line }, i) => (
            <g key={who} transform={`translate(64 ${150 + i * 86})`}>
              <g className={s.dealt} style={delay(i * 0.1)}>
                <rect width="520" height="76" fill={MIST} />
                <Photo who={who} w={76} bg={i ? LINE : GOLD} />
                <text x="92" y="35" fontSize="22" className={s.head}>
                  {NAMES[who]}
                </text>
                <text x="92" y="57" fontSize="16" className={s.plain}>
                  {line}
                </text>
                <Button x={410} y={17} w={92} h={42} label="Call" />
              </g>
            </g>
          ))}
      </g>
    </App>
  </Board>
);

/* ---- What you get ---- */

const CROWD: Who[] = ['maya', 'tom', 'ines', 'kofi', 'leo', 'priya', 'sam', 'june', 'omar', 'nina'];
const BACKS = [GOLD, WHITE, LINE];

/* In from the left, onto the list, and an answer goes out on the right. One line each. */

const FLOW: { who: Who; source: Source; when: string; reply: string }[] = [
  { who: 'maya', source: 'website', when: 'Just now', reply: 'Hi Maya!' },
  { who: 'ines', source: 'ad', when: '2 min ago', reply: 'Hello Ines!' },
  { who: 'tom', source: 'email', when: '5 min ago', reply: 'Hey Tom!' },
];

/** A small website, ad or email, 150 by 82. */
const Origin: React.FC<{ source: Source }> = ({ source }) => {
  if (source === 'website')
    return (
      <>
        <rect width="150" height="12" fill="#d3cfc6" />
        {[8, 16, 24].map((x) => (
          <circle key={x} cx={x} cy="6" r="2.5" />
        ))}
        <DoorPhoto x={0} y={12} w={70} h={70} />
        {[22, 40].map((y) => (
          <rect key={y} x="79" y={y} width="62" height="12" fill={LINE} />
        ))}
        <rect x="79" y="59" width="62" height="15" rx="7.5" />
      </>
    );
  if (source === 'ad')
    return (
      <>
        <rect width="150" height="82" fill={GOLD} />
        <DoorPhoto x={84} y={0} w={66} h={82} />
        <g fontSize="18" className={s.head}>
          <text x="10" y="37">Hello,</text>
          <text x="10" y="56">door!</text>
        </g>
      </>
    );
  return (
    <>
      <rect width="150" height="82" fill={LINE} />
      <path d="M24 34L75 4L126 34V82H24z" fill="#c9c5bb" />
      <rect x="35" y="12" width="80" height="60" fill={WHITE} />
      <Photo who="tom" x={41} y={18} w={20} />
      <rect x="67" y="20" width="40" height="5" />
      <rect x="67" y="30" width="28" height="4" fill="#c9c5bb" />
      <path d="M24 34L75 66L126 34V82H24z" fill={WHITE} />
      <path d="M24 34L75 66L126 34" fill="none" stroke={INK} strokeWidth="2.5" />
    </>
  );
};

const JoinedUp: React.FC<{ name: string }> = ({ name }) => {
  // On the small replies a long name takes two lines
  const lines = Array.from(name).length > 10 ? toLines(name) : [name];
  const size = Math.min(14.5, fitLines(lines, 90, 30));
  return (
    <>
      <g fontSize="16.5" fill={WHITE} className={s.head}>
        <text x="0" y="46">They ask</text>
        <text x="470" y="46">They hear back</text>
      </g>
      {FLOW.map(({ source }, i) => (
        <g key={source}>
          <path d={`M150 ${125 + i * 122}H200M436 ${125 + i * 122}H470`} className={s.wire} />
          <g transform={`translate(0 ${70 + i * 122})`}>
            <g className={s.dealt} style={delay(i * 0.5)}>
              <rect width="150" height="110" fill={WHITE} />
              <Origin source={source} />
              <IconMark icon={source} x={16} y={96} scale={0.72} />
              <text x="32" y="101.5" fontSize="16" className={s.head}>
                {source === 'website' ? 'Website' : source === 'ad' ? 'Ad' : 'Email'}
              </text>
            </g>
          </g>
        </g>
      ))}
      <App x={196} w={240} menu="gold" page="people" title="New today" name={name} aside={<></>}>
        {FLOW.map(({ who, source, when }, i) => (
          <g key={who} transform={`translate(48 ${54 + i * 122})`}>
            <g className={s.dealt} style={delay(0.35 + i * 0.5)}>
              <rect width="192" height="122" fill={i ? WHITE : GOLD} />
              {i > 0 && <path d="M0 0H192" stroke={LINE} strokeWidth="2" />}
              <Photo who={who} x={12} y={24} w={74} bg={i ? LINE : WHITE} />
              <text x="98" y="52" fontSize="23" className={s.head}>
                {NAMES[who]}
              </text>
              <text x="98" y="73" fontSize="15" className={i ? s.soft : s.plain}>
                {when}
              </text>
              <IconMark icon={source} x={107} y={89} scale={0.72} />
            </g>
          </g>
        ))}
      </App>
      {FLOW.map(({ who, reply }, i) => (
        <g key={who} transform={`translate(470 ${70 + i * 122})`}>
          <g className={s.popped} style={vars({ '--delay': `${0.9 + i * 0.5}s`, '--from': '0% 50%' })}>
            <rect width="130" height="110" fill={WHITE} />
            <rect x="10" y="10" width="24" height="24" fill={GOLD} />
            <text x="22" y="28" textAnchor="middle" fontSize="16" className={s.head}>
              {Array.from(name)[0]?.toUpperCase()}
            </text>
            {lines.map((line, n) => (
              <text key={n} x="41" y={22 + (n - (lines.length - 1) / 2) * size + size * 0.35} fontSize={size} className={s.head}>
                {line}
              </text>
            ))}
            <text x="10" y="66" fontSize="20" className={s.head}>
              {reply}
            </text>
            <Tick x={18} y={90} r={8} bg={INK} fg={WHITE} />
            <text x="32" y="95" fontSize="15" className={s.soft}>
              Sent for you
            </text>
          </g>
        </g>
      ))}
    </>
  );
};

const PAGES = ['Add someone', 'Move a card', 'Leave a note', 'See your week'];

/** Training on the left, the guide on the right, open at the same page. */
const Training: React.FC<{ name: string }> = ({ name }) => (
  <>
    <g className={s.arrive}>
      <image href="/images/crm/team.webp" x="0" y="10" width="372" height="217" />
      <rect x="0" y="191" width="212" height="36" fill={GOLD} />
      <text x="14" y="215" fontSize="18" className={s.head}>
        We show your team
      </text>
    </g>
    <g className={s.dealt} style={delay(0.15)}>
      <rect y="235" width="372" height="195" fill={WHITE} />
      <text x="16" y="266" fontSize="21" className={s.head}>
        Move a card
      </text>
      <text x="356" y="265" textAnchor="end" fontSize="15.5" className={s.soft}>
        Pick it up, drop it
      </text>
      {['New', 'Booked'].map((label, i) => (
        <g key={label} transform={`translate(${16 + i * 174} 280)`}>
          <rect width="166" height="138" fill={MIST} />
          <rect width="166" height="4" fill={i ? GOLD : '#d3cfc6'} />
          <text x="12" y="28" fontSize="18" className={s.head}>
            {label}
          </text>
          {i === 0 && <rect x="13" y="41" width="138" height="84" fill="none" stroke="#a5a096" strokeWidth="2" strokeDasharray="6 5" />}
        </g>
      ))}
      <g transform="translate(202 320) scale(1.16)">
        <g className={s.dragged}>
          <JobCard who="maya" job="Yellow door" price={180} on />
          <path d="M98 48V76L105 70L110 81L116 78.5L111 68H120Z" stroke={WHITE} strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </g>
    </g>
    <g className={s.dealt} style={delay(0.3)}>
      <rect x="380" y="10" width="220" height="420" fill={GOLD} />
      <rect x="380" y="10" width="12" height="420" fill="#2b2d2a" />
      <Brand x={410} y={48} width={172} size={19} name={name} />
      <g fontSize="46" className={s.head}>
        <text x="408" y="101">Your</text>
        <text x="408" y="143">guide</text>
      </g>
      {PAGES.map((text, i) => (
        <g key={text} transform={`translate(410 ${170 + i * 46})`}>
          {i === 1 && <rect x="-8" y="-2" width="186" height="40" fill={WHITE} />}
          <rect y="4" width="28" height="28" />
          <text x="14" y="24.5" textAnchor="middle" fontSize="17" fill={WHITE} className={s.head}>
            {i + 1}
          </text>
          <text x="38" y="24" fontSize="17" className={s.head}>
            {text}
          </text>
        </g>
      ))}
      <path d="M410 370H582" stroke={INK} strokeWidth="2.5" />
      <IconMark icon="chat" x={422} y={398} />
      <text x="442" y="404" fontSize="17" className={s.plain}>
        Stuck? Ask us.
      </text>
    </g>
  </>
);

export const IncludedScene: React.FC<SceneProps & { open: Delivery }> = ({ name, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'crm' && (
      <g className={s.arrive}>
        <App menu="gold" page="jobs" title="Jobs" name={name}>
          <JobsPage stage="booked" />
        </App>
      </g>
    )}
    {open === 'people' &&
      CROWD.map((who, i) => (
        <g key={who} transform={`translate(${(i % 5) * 121} ${10 + Math.floor(i / 5) * 213})`}>
          <g className={s.dealt} style={delay(i * 0.05)}>
            <Photo who={who} w={116} h={207} bg={BACKS[(i + Math.floor(i / 5)) % 3]} span={440} />
            <rect y="172" width="116" height="35" fill={INK} />
            <text x="10" y="196" fontSize="19" fill={WHITE} className={s.head}>
              {NAMES[who]}
            </text>
          </g>
        </g>
      ))}
    {open === 'joined' && <JoinedUp name={name} />}
    {open === 'guide' && <Training name={name} />}
  </Board>
);
