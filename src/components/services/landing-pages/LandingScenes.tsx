'use client';

import React from 'react';
import { Scene } from '../story/Scene';
import { LONG_FORM, QUESTIONS, SIGN_UPS, type Delivery, type Focus, type Form, type Match, type Pick, type Question, type Reply } from './content';
import { Bubble, Button, Cup, Flight, LandingPage, TARGET, vars } from './Pieces';
import s from './Landing.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
}

/** A new `play` starts the scene over. */
const Board: React.FC<SceneProps & { play: string; children: React.ReactNode }> = ({ on, playing, play, children }) => (
  <Scene on={on} className={s.scene}>
    <div>
      <svg key={`${on}-${play}`} viewBox="0 0 600 440" className={s.board} data-playing={playing}>
        {children}
      </svg>
    </div>
  </Scene>
);

/* ---- Focus: a homepage scatters people, a landing page doesn't ---- */

const BOXES = [
  { x: 24, y: 96, w: 268, h: 128, label: 'Our story', look: 'ink' },
  { x: 308, y: 96, w: 126, h: 128, label: 'Menu', look: 'grey' },
  { x: 450, y: 96, w: 126, h: 128, label: 'Jobs', look: 'gold' },
  { x: 24, y: 240, w: 126, h: 104, label: 'Blog', look: 'gold' },
  { x: 166, y: 240, w: 126, h: 104, label: 'Shops', look: 'grey' },
  { x: 308, y: 240, w: 268, h: 104, label: 'Follow us', look: 'ink' },
];
const WANDER = [
  [210, 178], [402, 196], [540, 190], [116, 316], [262, 310], [510, 312], [388, 28], [520, 392], [366, 140],
];

export const FocusScene: React.FC<SceneProps & { name: string; focus: Focus }> = ({ name, focus, ...scene }) => (
  <Board {...scene} play={focus}>
    {focus === 'home' ? (
      <>
        <rect width="600" height="440" fill="#ffffff" />
        <text x="24" y="50" fontSize={Math.min(24, 200 / (Array.from(name).length * 0.62))} className={s.brand}>
          {name}
        </text>
        {['Home', 'About', 'Press', 'Help', 'Log in'].map((link, i) => (
          <text key={link} x={262 + i * 68} y="49" fontSize="18" className={s.link}>
            {link}
          </text>
        ))}
        {BOXES.map((b) => (
          <g key={b.label} data-box={b.look}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} />
            <text x={b.x + 16} y={b.y + 36} fontSize="24" className={s.brand}>
              {b.label}
            </text>
          </g>
        ))}
        <rect y="364" width="600" height="76" fill="#e4e1d9" />
        <Button x={24} y={382} w={128} h={38} label="Free cup" />
        <text x="430" y="408" fontSize="18" className={s.link}>
          Newsletter
        </text>
        {WANDER.map(([x, y], i) => (
          <Flight
            key={i}
            path={`M${i % 2 ? 660 : -60} ${40 + i * 34}C${i % 2 ? 380 : 240} ${-30 + i * 20} ${x + (i % 3) * 60 - 60} ${y - 120} ${x} ${y}`}
            delay={0.3 + i * 0.14}
          />
        ))}
      </>
    ) : (
      <>
        <LandingPage name={name} pulse />
        {Array.from({ length: 10 }, (_, i) => (
          <Flight
            key={i}
            path={`M${i % 2 ? 660 : -60} ${20 + i * 26}C${i % 2 ? 420 : 200} ${-20 + i * 12} ${360 - i * 10} ${170 + (i % 4) * 34} ${TARGET.x} ${TARGET.y}`}
            delay={0.4 + i * 0.22}
            end="land"
          />
        ))}
      </>
    )}
  </Board>
);

/* ---- Match: what the ad says, the page says ---- */

export const MatchScene: React.FC<SceneProps & { name: string; match: Match }> = ({ name, match, ...scene }) => (
  <Board {...scene} play={match}>
    <g>
      <rect x="0" y="20" width="196" height="400" rx="22" fill="#080908" />
      <rect x="12" y="46" width="172" height="348" fill="#ffffff" />
      <text x="24" y="76" fontSize={Math.min(17, 146 / (Array.from(name).length * 0.62))} className={s.brand}>
        {name}
      </text>
      <rect x="12" y="92" width="172" height="196" fill="#ffc900" />
      <Cup x={34} y={104} h={172} name={name} />
      <text x="24" y="326" fontSize="28" className={s.headline}>
        First cup
      </text>
      <text x="24" y="354" fontSize="28" className={s.headline}>
        free
      </text>
      <text x="24" y="381" fontSize="14" className={s.link}>
        Ad
      </text>
    </g>
    {match === 'match' ? (
      <>
        <LandingPage name={name} look="white" x={232} y={84} w={368} headline={['First', 'cup', 'free.']} className={s.arrive} pulse />
        <Flight path={`M150 340C250 440 250 120 420 60S560 330 ${232 + TARGET.x * 0.613} ${84 + TARGET.y * 0.613}`} delay={0.6} secs={2} size={1.2} end="land" />
        <Bubble x={420} y={78} w={190} text="There it is!" delay={2.5} />
      </>
    ) : (
      <>
        <g className={s.arrive}>
          <rect x="232" y="84" width="368" height="270" fill="#ffffff" />
          <rect x="232" y="84" width="368" height="44" fill="#080908" />
          <text x="254" y="184" fontSize="34" className={s.headline}>
            Welcome to
          </text>
          <text x="254" y="220" fontSize="34" className={s.headline}>
            our website
          </text>
          <text x="254" y="260" fontSize="17" className={s.sub}>
            Proudly serving since 2009.
          </text>
          <g data-box="grey">
            <rect x="254" y="284" width="100" height="48" />
            <rect x="366" y="284" width="100" height="48" />
            <rect x="478" y="284" width="100" height="48" />
          </g>
        </g>
        <Flight path="M150 340C250 440 250 120 400 100S560 240 470 270S330 200 420 190S600 330 700 420" delay={0.6} secs={3} size={1.2} />
        <Bubble x={440} y={78} w={250} text="Where’s my cup?" delay={1.7} />
      </>
    )}
  </Board>
);

/* ---- Order: the page answers one question after another ---- */

const PART = 400;

export const OrderScene: React.FC<SceneProps & { name: string; question: Question }> = ({ name, question, ...scene }) => {
  const at = QUESTIONS.findIndex((q) => q.id === question);
  return (
    <Board {...scene} play="">
      <svg x="0" y="20" width="350" height={PART} viewBox={`0 0 350 ${PART}`}>
        <g className={s.scroll} style={{ transform: `translateY(${-at * PART}px)` }}>
          <rect width="350" height={PART * 4} fill="#ffffff" />
          <rect width="350" height={PART} fill="#ffc900" />
          <text x="26" y="78" fontSize="46" className={s.headline}>
            First cup
          </text>
          <text x="26" y="122" fontSize="46" className={s.headline}>
            free.
          </text>
          <Cup x={132} y={132} h={250} name={name} />

          {['Hot in minutes', 'Any milk you like', 'Ready to go'].map((line, i) => (
            <g key={line} transform={`translate(26 ${PART + 104 + i * 92})`}>
              <circle cx="24" cy="0" r="24" fill="#ffc900" />
              <path d="M13 1l8 8 14-16" className={s.check} />
              <text x="64" y="9" fontSize="25" className={s.headline}>
                {line}
              </text>
            </g>
          ))}

          <rect y={PART * 2} width="350" height={PART} fill="#ffc900" />
          <text x="26" y={PART * 2 + 92} fontSize="44" letterSpacing="4">
            ★★★★★
          </text>
          {['“The best', 'part of my', 'Monday.”'].map((line, i) => (
            <text key={line} x="26" y={PART * 2 + 170 + i * 50} fontSize="46" className={s.headline}>
              {line}
            </text>
          ))}
          <text x="28" y={PART * 2 + 324} fontSize="20" className={s.sub}>
            Sample review
          </text>

          <text x="26" y={PART * 3 + 128} fontSize="46" className={s.headline}>
            See you
          </text>
          <text x="26" y={PART * 3 + 174} fontSize="46" className={s.headline}>
            at the bar?
          </text>
          <Button x={26} y={PART * 3 + 216} w={298} h={72} label="Get my free cup" />
          <text x="175" y={PART * 3 + 324} fontSize="20" textAnchor="middle" className={s.sub}>
            No app. No card.
          </text>
        </g>
      </svg>
      {/* The questions, ticked off as the page answers them */}
      {QUESTIONS.map((q, i) => (
        <g key={q.id} className={s.question} data-state={i < at ? 'done' : i === at ? 'now' : 'next'} transform={`translate(378 ${52 + i * 94})`}>
          <rect width="222" height="72" />
          <text x="18" y="44" fontSize={q.label.length > 16 ? 19.5 : 23}>
            {q.label}
          </text>
        </g>
      ))}
      <g className={s.pointer} style={{ transform: `translate(352px, ${88 + at * 94}px)` }}>
        <path d="M26 0L-2 -18V18Z" fill="#ffc900" />
      </g>
    </Board>
  );
};

/* ---- Form: how much is too much ---- */

export const FormScene: React.FC<SceneProps & { name: string; form: Form }> = ({ name, form, ...scene }) => (
  <Board {...scene} play={form}>
    {form === 'long' ? (
      <>
        <rect x="100" y="0" width="400" height="440" fill="#ffffff" className={s.arrive} />
        {LONG_FORM.map((label, i) => (
          <g key={label} className={s.field} style={vars({ '--delay': `${0.3 + i * 0.09}s` })}>
            <rect x="126" y={20 + i * 45} width="348" height="37" className={s.box} />
            <text x="140" y={45 + i * 45} fontSize="17" className={s.sub}>
              {label}
            </text>
            {i < 4 && <rect x="290" y={33 + i * 45} width={i === 0 ? 40 : 150 - i * 14} height="11" className={s.typed} style={vars({ '--delay': `${1.2 + i * 0.75}s` })} />}
          </g>
        ))}
        <Button x={126} y={386} w={150} h={40} label="Submit" />
        <Flight path="M60 330C70 260 60 180 80 210S60 330 40 260S10 60 -120 -60" delay={2.2} secs={2.6} size={1.3} />
        <Bubble x={122} y={176} w={210} text="Maybe later" delay={2.9} />
      </>
    ) : (
      <>
        <rect x="70" y="70" width="460" height="300" fill="#ffffff" className={s.arrive} />
        <text x="104" y="142" fontSize="46" className={s.headline}>
          Where to?
        </text>
        <rect x="104" y="176" width="392" height="68" className={s.box} />
        <text x="126" y="219" fontSize="26" className={s.typing}>
          maya@example.com
        </text>
        <Button x={104} y={268} w={392} h={70} label="Get my free cup" className={s.tapped} delay={2} />
        <g className={s.done}>
          <rect x="70" y="70" width="460" height="300" fill="#080908" />
          <text x="104" y="190" fontSize="50" fill="#ffffff" className={s.headline}>
            Enjoy,
          </text>
          <text x="104" y="244" fontSize="50" fill="#ffffff" className={s.headline}>
            Maya!
          </text>
          <Cup x={306} y={88} h={264} name={name} />
        </g>
      </>
    )}
  </Board>
);

/* ---- Test: two pages, one winner ---- */

const LANDED = { a: 3, b: 9 };

export const TestScene: React.FC<SceneProps & { name: string; pick: Pick }> = ({ name, pick, ...scene }) => {
  // Waits a moment for a guess, then runs anyway
  const start = pick === 'none' ? 2.4 : 0.3;
  const done = start + 2.9;
  return (
    <Board {...scene} play={pick}>
      <LandingPage name={name} look="white" x={0} y={66} w={290} headline={['Great', 'coffee', 'awaits.']} sub="Find out more about us." action="Learn more" />
      <LandingPage name={name} x={310} y={66} w={290} />
      {(['a', 'b'] as const).map((id, side) => (
        <g key={id} transform={`translate(${side * 310} 0)`}>
          <text x="0" y="46" fontSize="36" fill="#f5f3ef" className={s.headline}>
            {id.toUpperCase()}
          </text>
          {pick === id && (
            <g className={s.tag}>
              <rect x="44" y="16" width="118" height="36" fill="#f5f3ef" />
              <text x="103" y="41" fontSize="19" textAnchor="middle" fill="#080908">
                Your pick
              </text>
            </g>
          )}
          {/* One mark for everyone who said yes */}
          {Array.from({ length: LANDED[id] }, (_, i) => (
            <g key={i} transform={`translate(${17 + i * 32} 316)`}>
              <g className={s.mark} style={vars({ '--delay': `${start + 0.9 + i * (id === 'a' ? 0.6 : 0.2)}s` })}>
                <path d="M15 0L-13 -12L-6 0L-13 12Z" fill={id === 'b' ? '#ffc900' : '#f5f3ef'} />
              </g>
            </g>
          ))}
          {Array.from({ length: LANDED[id] }, (_, i) => (
            <Flight
              key={i}
              path={`M${300 - side * 310} 480C${(i % 5) * 60} 420 ${260 - i * 16} 200 ${TARGET.x * 0.483} ${66 + TARGET.y * 0.483}`}
              delay={start + i * (id === 'a' ? 0.6 : 0.2)}
              secs={1}
              size={0.8}
              end="land"
            />
          ))}
        </g>
      ))}
      <g className={s.verdict} style={vars({ '--delay': `${done}s` })}>
        <rect x="0" y="352" width="600" height="76" fill="#ffc900" />
        <text x="300" y="402" fontSize="36" textAnchor="middle" fill="#080908" className={s.headline}>
          {pick === 'b' ? 'B wins. Good eye!' : pick === 'a' ? 'Surprise! B wins.' : 'B wins this one.'}
        </text>
      </g>
    </Board>
  );
};

/* ---- Reply: nobody is left hanging ---- */

export const ReplyScene: React.FC<SceneProps & { name: string; reply: Reply }> = ({ name, reply, ...scene }) => (
  <Board {...scene} play={reply}>
    {reply === 'them' ? (
      <>
        <g className={s.arrive}>
          <rect x="190" y="0" width="220" height="440" rx="26" fill="#080908" />
          <rect x="203" y="30" width="194" height="380" fill="#ffffff" />
        </g>
        <Cup x={222} y={184} h={208} name={name} className={s.pageCup} />
        <text x="219" y="82" fontSize="32" className={s.headline}>
          Thanks,
        </text>
        <text x="219" y="114" fontSize="32" className={s.headline}>
          Maya!
        </text>
        <text x="219" y="146" fontSize="17" className={s.sub}>
          Show this at the bar.
        </text>
        <Flight path="M700 60C560 -20 500 120 560 160S640 60 520 70S420 90 398 100" delay={0.4} secs={1.8} size={1.4} />
        <Bubble x={92} y={226} w={160} text="So easy!" delay={1.6} />
      </>
    ) : (
      <>
        <rect width="600" height="440" fill="#ffffff" className={s.arrive} />
        <text x="28" y="62" fontSize="34" className={s.headline}>
          New sign-ups
        </text>
        {SIGN_UPS.map(({ who, from }, i) => (
          <g key={who} className={s.row} style={vars({ '--delay': `${0.5 + (SIGN_UPS.length - 1 - i) * 0.65}s` })}>
            <rect x="28" y={90 + i * 84} width="544" height="72" className={i === 0 ? s.newest : s.box} />
            <text x="50" y={135 + i * 84} fontSize="27" className={s.headline}>
              {who}
            </text>
            <text x="550" y={134 + i * 84} fontSize="21" textAnchor="end" className={s.sub}>
              {from}
            </text>
          </g>
        ))}
      </>
    )}
  </Board>
);

/* ---- What you get ---- */

const REUSED: { headline: [string, string, string]; action: string; look: 'gold' | 'white' | 'ink' }[] = [
  { headline: ['Your first', 'cup is', 'on us.'], action: 'Get my free cup', look: 'gold' },
  { headline: ['Bring', 'a friend', 'Friday.'], action: 'Bring someone', look: 'white' },
  { headline: ['Iced is', 'back for', 'summer.'], action: 'Cool me down', look: 'ink' },
];

export const IncludedScene: React.FC<SceneProps & { name: string; open: Delivery }> = ({ name, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'page' && (
      <>
        <LandingPage name={name} x={0} y={40} w={490} className={s.arrive} />
        <g className={s.late}>
          <rect x="412" y="96" width="188" height="344" rx="24" fill="#f5f3ef" />
          <svg x="422" y="120" width="168" height="296" viewBox="0 0 168 296">
            <rect width="168" height="296" fill="#ffc900" />
            <text x="14" y="28" fontSize={Math.min(13, 138 / (Array.from(name).length * 0.62))} className={s.brand}>
              {name}
            </text>
            {['Your first', 'cup is on us.'].map((line, i) => (
              <text key={line} x="13" y={60 + i * 24} fontSize="24" className={s.headline}>
                {line}
              </text>
            ))}
            <Cup x={34} y={98} h={134} name={name} />
            <Button x={12} y={246} w={144} h={38} label="Get my free cup" />
          </svg>
        </g>
      </>
    )}
    {open === 'form' && (
      <>
        <g className={s.arrive}>
          <rect x="0" y="80" width="264" height="280" fill="#ffc900" />
          <text x="24" y="138" fontSize="34" className={s.headline}>
            Where to?
          </text>
          <rect x="24" y="164" width="216" height="56" fill="#ffffff" />
          <text x="38" y="199" fontSize="19" className={s.sub}>
            maya@example.com
          </text>
          <Button x={24} y={244} w={216} h={56} label="Get my cup" />
        </g>
        {['Your inbox', 'Customer list', 'Ad tracking'].map((label, i) => (
          <g key={label}>
            <Flight path={`M250 220C330 ${200 + i * 30} 300 ${116 + i * 104} 352 ${116 + i * 104}`} delay={0.7 + i * 0.3} secs={1} />
            <g className={s.row} style={vars({ '--delay': `${1.4 + i * 0.3}s` })}>
              <rect x="376" y={76 + i * 104} width="224" height="80" fill="#f5f3ef" />
              <text x="396" y={125 + i * 104} fontSize="25" className={s.headline}>
                {label}
              </text>
            </g>
          </g>
        ))}
      </>
    )}
    {open === 'test' && (
      <>
        <LandingPage name={name} look="white" x={0} y={30} w={380} headline={['Great', 'coffee', 'awaits.']} sub="Find out more about us." action="Learn more" className={s.arrive} />
        <LandingPage name={name} x={200} y={146} w={400} className={s.late} />
      </>
    )}
    {open === 'template' &&
      REUSED.map((page, i) => (
        <g key={page.action} className={s.dealt} style={vars({ '--delay': `${0.1 + i * 0.35}s` })}>
          <LandingPage name={name} {...page} sub="Pop in any morning this week." x={i * 85} y={i * 77} w={390} />
        </g>
      ))}
  </Board>
);
