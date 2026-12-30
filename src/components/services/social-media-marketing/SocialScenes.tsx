'use client';

import React from 'react';
import { AppBoard as Board, Brand, Button, GOLD, INK, LINE, MIST, Tick, WHITE, delay } from '../story/AppKit';
import k from '../story/AppKit.module.css';
import { fitLines, toLines } from '../story/lines';
import { FIRST_HOUR, HABITS, PARTNERS, REPLIES, SEEN, hourName, mood, type Delivery, type Habit, type Kind, type Look, type Partner, type Reply } from './content';
import { Avatar, Heart, Phone, Rule, Shot, type Photo } from './Pieces';
import s from './Social.module.css';

interface SceneProps {
  on: boolean;
  playing: boolean;
  name: string;
}

/** Charcoal, for panels that sit on the black stage. */
const COAL = '#232422';
const count = (n: number) => n.toLocaleString('en-US');

/* ---- Plan: four weeks of posts ---- */

const FOOD: Photo[] = ['cupcake', 'bread', 'whitecake', 'darkcup', 'pastries', 'naked', 'cake', 'cookies', 'slice', 'flour', 'wedge', 'baker'];
/** The days that get a post, counted from the first Monday. */
const POSTS: Record<Habit, number[]> = {
  whenever: [1, 2, 4],
  daily: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  planned: [1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26],
};
const CELL = 600 / 7;
const ROW = 77;

const Month: React.FC<{ habit: Habit }> = ({ habit }) => (
  <>
    <rect y="10" width="600" height="338" fill={WHITE} />
    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
      <text key={day} x={CELL * (i + 0.5)} y="32" textAnchor="middle" fontSize="16" className={k.head}>
        {day}
      </text>
    ))}
    {Array.from({ length: 28 }, (_, day) => {
      const x = (day % 7) * CELL;
      const y = 40 + Math.floor(day / 7) * ROW;
      const post = POSTS[habit].indexOf(day);
      return (
        <g key={day}>
          <rect x={x + 2} y={y + 2} width={CELL - 4} height={ROW - 4} fill={MIST} />
          <text x={x + 11} y={y + 22} fontSize="15" className={k.soft}>
            {day + 1}
          </text>
          {post >= 0 && (
            <g key={habit} className={k.popped} style={delay(0.05 + post * 0.06)}>
              <Shot photo={FOOD[post]} x={x + 2} y={y + 2} w={CELL - 4} h={ROW - 4} at={FOOD[post] === 'baker' ? 'xMidYMin' : 'xMidYMid'} />
            </g>
          )}
          {habit === 'daily' && day > 8 && day < 14 && (
            <text key="stuck" x={x + CELL / 2} y={y + 52} textAnchor="middle" fontSize="38" className={`${k.head} ${k.number}`} style={delay(0.7 + (day - 9) * 0.1)}>
              ?
            </text>
          )}
        </g>
      );
    })}
  </>
);

export const PlanScene: React.FC<SceneProps & { habit: Habit }> = ({ habit, name: _name, ...scene }) => {
  const { verdict, detail } = HABITS.find(({ id }) => id === habit) ?? HABITS[0];
  return (
    <Board {...scene} play="">
      <Month habit={habit} />
      <rect y="354" width="600" height="76" fill={habit === 'planned' ? GOLD : COAL} className={k.tint} />
      <g key={habit} className={k.number} style={delay(0.2)}>
        <text x="20" y="389" fontSize="25" fill={habit === 'planned' ? INK : WHITE} className={k.head}>
          {verdict}
        </text>
        <text x="21" y="414" fontSize="17" fill={habit === 'planned' ? INK : WHITE} className={k.plain}>
          {detail}
        </text>
        {habit === 'planned' && <Tick x={560} y={392} r={19} bg={INK} fg={WHITE} className={k.stamp} />}
      </g>
    </Board>
  );
};

/* ---- Look: the same page, before and after ---- */

const GOOD: Photo[] = ['cupcake', 'bread', 'whitecake', 'flour', 'baker', 'cake', 'slice', 'darkcup', 'pastries'];
/** Blurry photos and shouty signs. */
const MESS: (Photo | string)[] = ['bad1', 'SALE!!!', 'bad2', 'Good day', 'bad3', 'We r open', 'bad2', 'bad1', 'CALL NOW'];
const SIDE = 137;

export const LookScene: React.FC<SceneProps & { look: Look }> = ({ look, name, ...scene }) => {
  const after = look === 'after';
  const lines = toLines(name);
  const em = Math.min(22, fitLines(lines, 142, 56));
  return (
    <Board {...scene} play="">
      <rect y="10" width="600" height="420" fill={WHITE} />
      {GOOD.map((photo, i) => {
        const mess = MESS[i];
        return (
          <g key={photo} transform={`translate(${(i % 3) * (SIDE + 4.5)} ${10 + Math.floor(i / 3) * (SIDE + 4.5)})`}>
            {mess.startsWith('bad') ? (
              <Shot photo={mess as Photo} w={SIDE} />
            ) : (
              <>
                <rect width={SIDE} height={SIDE} fill={i === 1 ? '#8d897f' : i === 3 ? '#cbc7bd' : '#5d5a53'} />
                <text
                  x={SIDE / 2}
                  y={SIDE / 2 + 7}
                  textAnchor="middle"
                  fontSize={i === 1 ? 30 : 19}
                  fill={i === 3 ? '#5d5a53' : WHITE}
                  transform={`rotate(${[0, -12, 0, 6, 0, -5, 0, 0, 9][i]} ${SIDE / 2} ${SIDE / 2})`}
                  style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700 }}
                >
                  {mess}
                </text>
              </>
            )}
            {after && (
              <g className={s.fresh} style={{ animationDelay: `${i * 0.07}s` }}>
                <Shot photo={photo} w={SIDE} at={photo === 'baker' ? 'xMidYMin' : 'xMidYMid'} />
              </g>
            )}
          </g>
        );
      })}
      <g transform="translate(438 10)">
        <Avatar x={36} y={38} r={26} name={name} />
        <text fontSize={em} className={k.head}>
          {lines.map((line, i) => (
            <tspan key={i} x="10" y={118 - (lines.length - 1 - i) * em}>
              {line}
            </tspan>
          ))}
        </text>
        <text x="10" y="140" fontSize="16" className={k.plain}>
          Cakes and bread
        </text>
        <Rule d="M10 160H152" />
        <text x="10" y="186" fontSize="16" className={k.plain}>
          Open every day
        </text>
        <text x="10" y="208" fontSize="16" className={k.plain}>
          7 am to 9 pm
        </text>
        <Rule d="M10 226H152" />
        <g key={look} className={k.arrive}>
          <text x="10" y="272" fontSize="40" className={k.head}>
            {after ? '1 in 5' : '1 in 50'}
          </text>
          <text fontSize="17" className={k.plain}>
            <tspan x="10" y="298">
              visitors press
            </tspan>
            <tspan x="10" y="319">
              follow
            </tspan>
          </text>
          <Button x={10} y={350} w={142} h={48} label={after ? 'Following' : 'Follow'} gold={after} />
        </g>
      </g>
    </Board>
  );
};

/* ---- Make: one cake, posted four ways ---- */

const PhotoPost: React.FC<{ name: string }> = ({ name }) => (
  <>
    <Avatar x={34} y={38} r={15} name={name} />
    <Brand x={58} y={44} width={148} size={17} name={name} />
    <Shot photo="cake" x={9} y={66} w={206} h={236} />
    <g className={k.popped} style={delay(0.5)}>
      <Heart x={36} y={328} scale={1.3} />
    </g>
    <text x="60" y="334" fontSize="18" className={k.head}>
      312 likes
    </text>
    <text fontSize="16" className={k.plain}>
      <tspan x="24" y="366">
        Four layers. No,
      </tspan>
      <tspan x="24" y="387">
        we won’t share.
      </tspan>
    </text>
  </>
);

const VideoPost: React.FC = () => (
  <>
    <rect x="9" y="9" width="206" height="402" rx="18" fill={INK} />
    <Shot photo="flour" x={9} y={34} w={206} h={270} />
    <path d="M100 148L132 168L100 188Z" fill={WHITE} />
    <text fontSize="25" fill={WHITE} className={k.head}>
      <tspan x="24" y="336">
        It starts with
      </tspan>
      <tspan x="24" y="363">
        a mess
      </tspan>
    </text>
    <path d="M24 388H200" stroke="#5d5a53" strokeWidth="5" />
    <rect x="24" y="385.5" width="176" height="5" fill={GOLD} className={s.play} />
  </>
);

const PollPost: React.FC = () => (
  <>
    <Shot photo="darkcup" x={9} y={34} w={206} h={186} at="xMidYMax" />
    <text fontSize="26" className={k.head}>
      <tspan x="24" y="256">
        Which one
      </tspan>
      <tspan x="24" y="283">
        this Sunday?
      </tspan>
    </text>
    {[
      ['Chocolate', 71],
      ['Vanilla', 29],
    ].map(([flavour, votes], i) => (
      <g key={flavour} transform={`translate(24 ${300 + i * 50})`}>
        <rect width="176" height="42" fill={MIST} />
        <rect width={1.76 * Number(votes)} height="42" fill={i ? LINE : GOLD} className={k.bar} style={delay(0.5)} />
        <text x="10" y="27" fontSize="17" className={k.head}>
          {flavour}
        </text>
        <text x="166" y="27" textAnchor="end" fontSize="17" className={`${k.plain} ${k.number}`} style={delay(1)}>
          {votes}%
        </text>
      </g>
    ))}
  </>
);

const TIPS: { photo: Photo; tip: string[] }[] = [
  { photo: 'whitecake', tip: ['Keep it', 'soft for days'] },
  { photo: 'wedge', tip: ['Cut only what', 'you’ll eat'] },
  { photo: 'cookies', tip: ['Add a biscuit', 'to the tin'] },
];

const HowTo: React.FC<{ name: string }> = ({ name }) => (
  <>
    <Avatar x={34} y={38} r={15} name={name} />
    <Brand x={58} y={44} width={148} size={17} name={name} />
    <svg x="9" y="66" width="206" height="306">
      <g className={s.swipe} style={{ transform: 'translateX(-412px)' }}>
        {TIPS.map(({ photo, tip }, i) => (
          <g key={photo} transform={`translate(${i * 206} 0)`}>
            <Shot photo={photo} w={206} h={214} />
            <rect y="214" width="206" height="92" fill={GOLD} />
            <text fontSize="23" className={k.head}>
              <tspan x="15" y="252">
                {tip[0]}
              </tspan>
              <tspan x="15" y="278">
                {tip[1]}
              </tspan>
            </text>
          </g>
        ))}
      </g>
    </svg>
    {TIPS.map(({ photo }, i) => (
      <circle key={photo} cx={96 + i * 16} cy="391" r="4.5" fill={i === 2 ? INK : LINE} />
    ))}
  </>
);

const WORKS: Record<Kind, [string, string]> = {
  photo: ['Makes them', 'hungry'],
  video: ['Shows how', 'you do it'],
  story: ['Gets them', 'talking'],
  swipe: ['Worth', 'saving'],
};

export const MakeScene: React.FC<SceneProps & { kind: Kind }> = ({ kind, name, ...scene }) => (
  <Board {...scene} play={kind}>
    <Shot photo="cake" x={0} y={10} w={236} h={344} />
    <rect y="354" width="236" height="76" fill={WHITE} />
    <text x="18" y="386" fontSize="23" className={k.head}>
      One cake
    </text>
    <text x="18" y="411" fontSize="17" className={k.plain}>
      One morning’s work
    </text>
    <path d="M236 220H256" className={k.wire} />
    <g className={k.arrive}>
      <Phone x={256}>
        {kind === 'photo' && <PhotoPost name={name} />}
        {kind === 'video' && <VideoPost />}
        {kind === 'story' && <PollPost />}
        {kind === 'swipe' && <HowTo name={name} />}
      </Phone>
    </g>
    <g className={k.dealt} style={delay(0.4)}>
      <Heart x={510} y={184} scale={1.5} stroke={GOLD} />
      <text fontSize="20" fill={WHITE} className={k.head}>
        <tspan x="492" y="228">
          {WORKS[kind][0]}
        </tspan>
        <tspan x="492" y="252">
          {WORKS[kind][1]}
        </tspan>
      </text>
    </g>
  </Board>
);

/* ---- Timing: the slider picks the hour ---- */

const TALLEST = Math.max(...SEEN);
const BAR = 552 / SEEN.length;

export const TimingScene: React.FC<SceneProps & { hour: number }> = ({ hour, name: _name, ...scene }) => {
  const seen = SEEN[hour - FIRST_HOUR];
  return (
    <Board {...scene} play="">
      <rect y="10" width="600" height="420" fill={WHITE} />
      <rect y="10" width="600" height="138" fill={INK} />
      <text x="24" y="88" fontSize="62" fill={GOLD} className={k.head}>
        {hourName(hour)}
      </text>
      <text x="26" y="122" fontSize="19" fill={WHITE} className={k.plain}>
        {mood(hour)}
      </text>
      <text x="576" y="88" textAnchor="end" fontSize="48" fill={WHITE} className={k.head}>
        {count(seen)}
      </text>
      <text x="576" y="122" textAnchor="end" fontSize="19" fill={WHITE} className={k.plain}>
        people see it
      </text>
      {SEEN.map((n, i) => {
        const tall = (n / TALLEST) * 206;
        const chosen = i === hour - FIRST_HOUR;
        return (
          <g key={i}>
            <rect x={24 + i * BAR + 2.5} y={388 - tall} width={BAR - 5} height={tall} fill={chosen ? GOLD : INK} className={k.tint} />
            {i % 4 === 0 && (
              <text x={24 + (i + 0.5) * BAR} y="414" textAnchor="middle" fontSize="16" className={k.plain}>
                {hourName(i + FIRST_HOUR)}
              </text>
            )}
          </g>
        );
      })}
      <g className={k.moving} style={{ transform: `translateX(${24 + (hour - FIRST_HOUR + 0.5) * BAR}px)`, transitionDuration: '0.3s' }}>
        <path d={`M0 ${376 - (seen / TALLEST) * 206}l-9 -13h18z`} />
      </g>
    </Board>
  );
};

/* ---- Replies: one question, three ways to answer ---- */

export const RepliesScene: React.FC<SceneProps & { reply: Reply }> = ({ reply, name, ...scene }) => {
  const { says, then, result } = REPLIES.find(({ id }) => id === reply) ?? REPLIES[0];
  const sold = reply === 'real';
  return (
    <Board {...scene} play={reply}>
      <Shot photo="naked" x={0} y={10} w={210} h={328} />
      <rect x="210" y="10" width="390" height="328" fill={WHITE} />
      <text x="230" y="46" fontSize="21" className={k.head}>
        Comments
      </text>
      <Rule d="M230 62H580" />
      <g className={k.dealt} style={delay(0.1)}>
        <Shot photo="meera" x={230} y={80} w={58} />
        <rect x="298" y="80" width="282" height="86" fill={MIST} />
        <text x="314" y="106" fontSize="16" className={k.soft}>
          Meera
        </text>
        <text fontSize="20" className={k.head}>
          <tspan x="314" y="130">
            Do you make
          </tspan>
          <tspan x="314" y="153">
            eggless cakes?
          </tspan>
        </text>
      </g>
      {says ? (
        <g className={k.dealt} style={delay(0.7)}>
          <rect x="230" y="184" width="290" height="68" fill={sold ? GOLD : LINE} />
          <Brand x={246} y={210} width={250} size={16} name={name} />
          <text x="246" y="236" fontSize="17.5" className={k.plain}>
            {says}
          </text>
          <Avatar x={552} y={218} r={27} name={name} />
        </g>
      ) : (
        <g className={k.number} style={delay(0.7)}>
          <text x="405" y="226" textAnchor="middle" fontSize="18" className={k.soft}>
            No reply for 3 days
          </text>
        </g>
      )}
      {sold && (
        <g className={k.dealt} style={delay(1.4)}>
          <Shot photo="meera" x={230} y={268} w={52} />
          <rect x="292" y="268" width="288" height="52" fill={MIST} />
          <text x="308" y="301" fontSize="20" className={k.head}>
            Chocolate, please!
          </text>
        </g>
      )}
      <g className={k.dealt} style={delay(sold ? 1.9 : 1.2)}>
        <rect y="346" width="600" height="84" fill={sold ? GOLD : COAL} />
        <text x="20" y="383" fontSize="25" fill={sold ? INK : WHITE} className={k.head}>
          {then}
        </text>
        <text x="21" y="409" fontSize="17" fill={sold ? INK : WHITE} className={k.plain}>
          {result}
        </text>
        {sold && <Tick x={558} y={388} r={20} bg={INK} fg={WHITE} />}
      </g>
    </Board>
  );
};

/* ---- Partners: who sends people through the door ---- */

export const PartnersScene: React.FC<SceneProps & { partner: Partner }> = ({ partner, name: _name, ...scene }) => {
  const { id, name: person, who, follow, near, came, verdict } = PARTNERS.find((p) => p.id === partner) ?? PARTNERS[0];
  return (
    <Board {...scene} play={partner}>
      <g className={k.arrive}>
        <Shot photo={id} x={0} y={10} w={270} h={344} />
        <rect y="354" width="270" height="76" fill={INK} />
        <text x="18" y="387" fontSize="25" fill={WHITE} className={k.head}>
          {person}
        </text>
        <text x="18" y="412" fontSize="17" fill={WHITE} className={k.plain}>
          {who}
        </text>
      </g>
      {[
        { n: follow, label: 'follow', wide: 322 },
        { n: near, label: 'live near the bakery', wide: Math.max(10, Math.min(322, 322 * Math.sqrt(near / follow))) },
      ].map(({ n, label, wide }, i) => (
        <g key={label} className={k.dealt} style={delay(0.2 + i * 0.25)}>
          <rect x="278" y={10 + i * 116} width="322" height="110" fill={WHITE} />
          <text x="296" y={54 + i * 116} fontSize="36" className={k.head}>
            {count(n)}
          </text>
          <text x="297" y={80 + i * 116} fontSize="18" className={k.plain}>
            {label}
          </text>
          <rect x="278" y={108 + i * 116} width={wide} height="12" fill={INK} className={k.bar} style={delay(0.5 + i * 0.25)} />
        </g>
      ))}
      <g className={k.dealt} style={delay(0.75)}>
        <rect x="278" y="242" width="322" height="188" fill={INK} />
        <text x="296" y="318" fontSize="76" fill={GOLD} className={k.head}>
          {came}
        </text>
        <text x="298" y="348" fontSize="19" fill={WHITE} className={k.plain}>
          came in for cake
        </text>
        <path d="M296 370H582" stroke="#3a3b38" strokeWidth="2" />
        <text x="297" y="402" fontSize="16.5" fill={WHITE} className={k.plain}>
          {verdict}
        </text>
      </g>
    </Board>
  );
};

/* ---- What you get ---- */

const Shoots: React.FC = () => (
  <>
    {(
      [
        ['baker', 0, 10, 230, 420, 'xMidYMid'],
        ['cupcake', 236, 10, 179, 207, 'xMidYMid'],
        ['flour', 421, 10, 179, 280, 'xMidYMid'],
        ['cake', 236, 223, 179, 207, 'xMidYMin'],
        ['slice', 421, 296, 179, 134, 'xMidYMid'],
      ] as const
    ).map(([photo, x, y, w, h, at], i) => (
      <g key={photo} className={k.dealt} style={delay(i * 0.12)}>
        <Shot photo={photo} x={x} y={y} w={w} h={h} at={at} />
        {photo === 'flour' && <path d="M496 132L528 152L496 172Z" fill={WHITE} />}
      </g>
    ))}
  </>
);

const INBOX: { who: Photo; name: string; asks: string; gets: string; you?: boolean }[] = [
  { who: 'meera', name: 'Meera', asks: 'Any eggless cakes?', gets: 'Answered' },
  { who: 'foodie', name: 'Rahul', asks: 'Open on Sunday?', gets: 'Answered' },
  { who: 'dev', name: 'Dev', asks: 'A cake for 200 people?', gets: 'Sent to you', you: true },
];

const Inbox: React.FC = () => (
  <>
    {INBOX.map(({ who, name, asks, gets, you }, i) => (
      <g key={name} transform={`translate(0 ${10 + i * 142})`}>
        <g className={k.dealt} style={delay(0.1 + i * 0.18)}>
          <rect width="600" height="136" fill={you ? GOLD : WHITE} />
          <Shot photo={who} w={136} />
          <text x="156" y="58" fontSize="18" className={k.plain}>
            {name}
          </text>
          <text x="156" y="88" fontSize="24" className={k.head}>
            {asks}
          </text>
          <g className={k.popped} style={delay(0.7 + i * 0.25)}>
            <rect x="466" y="48" width="118" height="40" fill={you ? INK : MIST} />
            <text x="525" y="74" textAnchor="middle" fontSize="17" fill={you ? WHITE : INK} className={k.head}>
              {gets}
            </text>
          </g>
        </g>
      </g>
    ))}
  </>
);

const LIKED: { photo: Photo; likes: number; next: string }[] = [
  { photo: 'baker', likes: 640, next: 'More of this' },
  { photo: 'cake', likes: 312, next: 'Keep going' },
  { photo: 'cookies', likes: 48, next: 'Try it as a video' },
];

const Report: React.FC<{ name: string }> = ({ name }) => (
  <svg y="10" width="600" height="420" viewBox="0 0 600 420">
    <rect width="600" height="420" fill={WHITE} />
    <rect width="600" height="50" fill={GOLD} />
    <Brand x={20} y={34} width={380} size={23} name={name} />
    <text x="580" y="33" textAnchor="end" fontSize="18" className={k.plain}>
      This month
    </text>
    {LIKED.map(({ photo, likes, next }, i) => (
      <g key={photo} transform={`translate(0 ${50 + i * 123.4})`}>
        <g className={k.dealt} style={delay(0.1 + i * 0.12)}>
          {i > 0 && <Rule d="M0 0H600" />}
          <Shot photo={photo} x={20} y={14} w={96} at={photo === 'cookies' ? 'xMidYMid' : 'xMidYMin'} />
          <text x="134" y="54" fontSize="24" className={k.head}>
            {next}
          </text>
          <text x="546" y="54" textAnchor="end" fontSize="27" className={k.head}>
            {likes}
          </text>
          <Heart x={566} y={45} scale={0.95} />
          <rect x="134" y="72" width="446" height="22" fill={MIST} />
          <rect x="134" y="72" width={(446 * likes) / 700} height="22" fill={i ? INK : GOLD} className={k.bar} style={delay(0.4 + i * 0.12)} />
        </g>
      </g>
    ))}
  </svg>
);

export const IncludedScene: React.FC<SceneProps & { open: Delivery }> = ({ name, open, ...scene }) => (
  <Board {...scene} play={open}>
    {open === 'month' && (
      <>
        <Month habit="planned" />
        <g className={k.dealt} style={delay(0.8)}>
          <rect y="354" width="600" height="76" fill={GOLD} />
          <text x="20" y="400" fontSize="25" className={k.head}>
            12 posts, ready for your OK
          </text>
          <Button x={460} y={369} w={122} h={46} label="Approve" />
        </g>
      </>
    )}
    {open === 'shoots' && <Shoots />}
    {open === 'inbox' && <Inbox />}
    {open === 'report' && <Report name={name} />}
  </Board>
);
