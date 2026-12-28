'use client';

import React from 'react';
import { Play } from 'lucide-react';
import { Scene, fitName, fitWords } from '../story/Scene';
import { EASES, type Delivery, type Detail, type Ease, type Reveal, type Word } from './content';
import { Guidelines } from './Guidelines';
import { BASE, BURSTS, CAP, COLUMN, R, jumpEasings, letterEasing } from './jump';
import { round, useBeat } from './motion';
import s from './Motion.module.css';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

interface SceneProps {
  on: boolean;
  playing: boolean;
}

/* ---- Timing: the same hops, three ways ---- */

const DOT = { x: COLUMN / 2, y: BASE - CAP - R };

/** Bored, content or delighted, depending on how it gets to move. */
const Face: React.FC<{ ease: Ease }> = ({ ease }) => {
  const { x, y } = DOT;
  return (
    <g className={s.look}>
      {ease === 'stiff' ? (
        <path className={s.mouth} d={`M${x - 29} ${y - 8}h19M${x + 10} ${y - 8}h19M${x - 13} ${y + 22}h26`} />
      ) : (
        <>
          <g className={s.blink}>
            <ellipse className={s.ink} cx={x - 18} cy={y - 11} rx="8" ry={ease === 'springy' ? 15 : 10} />
            <ellipse className={s.ink} cx={x + 18} cy={y - 11} rx="8" ry={ease === 'springy' ? 15 : 10} />
          </g>
          {ease === 'smooth' ? (
            <path className={s.mouth} d={`M${x - 15} ${y + 15}q15 14 30 0`} />
          ) : (
            <path className={s.ink} d={`M${x - 23} ${y + 11}h46a23 23 0 0 1-46 0z`} />
          )}
        </>
      )}
    </g>
  );
};

/** Everything that hops: the dot itself, and the after-images that chase it. */
const Hopper: React.FC<{ late?: number; children?: React.ReactNode }> = ({ late = 0, children }) => (
  <g className={s.jumpX} data-late={late > 0} style={{ '--late': late } as React.CSSProperties}>
    <g className={s.jumpY}>
      <g className={s.squash}>
        <circle className={s.gold} cx={DOT.x} cy={DOT.y} r={R} />
        {children}
      </g>
    </g>
  </g>
);

export const TimingScene: React.FC<SceneProps & { ease: Ease }> = ({ on, playing, ease }) => (
  <Scene on={on} className={s.scene}>
    <div key={`${on}-${ease}`} className={s.timing} data-ease={ease} data-playing={playing} style={jumpEasings(ease)}>
      <svg viewBox="0 0 600 440">
        {/* Behind the word, so they never tint it */}
        <g className={s.dotIn}>
          {[3, 2, 1].map((late) => (
            <Hopper key={late} late={late} />
          ))}
        </g>
        {Array.from(EASES.find((e) => e.id === ease)?.word ?? '').map((l, i) => (
          <g key={i} className={s.letterIn} style={at(i)}>
            <text
              className={s.letter}
              x={COLUMN * i + 4}
              y={BASE}
              textLength={COLUMN - 8}
              lengthAdjust="spacingAndGlyphs"
              style={{ '--give': letterEasing(ease, i) } as React.CSSProperties}
            >
              {l.toUpperCase()}
            </text>
          </g>
        ))}
        {ease === 'springy' &&
          BURSTS.map((burst) => (
            <g key={burst.hop} style={at(burst.hop)}>
              {burst.bits.map((bit, i) => (
                <circle
                  key={i}
                  className={s.bit}
                  cx={burst.x}
                  cy={BASE - CAP}
                  r={bit.size}
                  data-gold={i % 2 === 0}
                  style={{ '--x': `${bit.x}px`, '--y': `${bit.y}px` } as React.CSSProperties}
                />
              ))}
            </g>
          ))}
        <g className={s.dotIn}>
          <Hopper>
            <Face ease={ease} />
          </Hopper>
        </g>
      </svg>
    </div>
  </Scene>
);

/* ---- Words that do what they say ---- */

export const WordsScene: React.FC<SceneProps & { word: Word }> = ({ on, playing, word }) => {
  const beat = useBeat(on && playing, 2800, word);
  const letters = Array.from(word);
  return (
    <Scene on={on} className={s.scene}>
      <div key={`${on}-${word}-${beat}`} className={s.words} data-word={word}>
        {Array.from({ length: word === 'stretch' ? 1 : 3 }, (_, row) => (
          <p key={row} style={{ '--size': `${round(60 / (letters.length * 0.745), 2)}em` } as React.CSSProperties}>
            {letters.map((l, i) => (
              <span key={i} style={{ '--n': i + row * 1.5, '--tilt': `${i % 2 ? 9 : -9}deg` } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </p>
        ))}
      </div>
    </Scene>
  );
};

/* ---- Logo ---- */

const QUARTERS = ['M100 100V4A96 96 0 0 0 4 100Z', 'M100 100V4A96 96 0 0 1 196 100Z', 'M100 100V196A96 96 0 0 0 196 100Z', 'M100 100V196A96 96 0 0 1 4 100Z'];

export const LogoScene: React.FC<SceneProps & { name: string; reveal: Reveal }> = ({ on, playing, name, reveal }) => {
  const beat = useBeat(on && playing, 3600, reveal);
  return (
    <Scene on={on} className={s.scene}>
      <div key={`${on}-${reveal}-${beat}`} className={s.logo} data-reveal={reveal}>
        <svg viewBox="0 0 200 200">
          <g className={s.mark}>
            {QUARTERS.map((d, i) => (
              <path key={d} d={d} style={{ '--x': i % 3 ? 1 : -1, '--y': i < 2 ? -1 : 1 } as React.CSSProperties} />
            ))}
          </g>
          <circle className={s.outline} cx="100" cy="100" r="93" pathLength={1} />
          <text className={s.initial} x="100" y="141" textAnchor="middle">
            {Array.from(name)[0]?.toUpperCase()}
          </text>
        </svg>
        <p style={{ fontSize: `${round(fitName(name, 54, 8), 2)}em` }}>
          {Array.from(name).map((l, i) => (
            <span key={i} style={at(i)}>
              {l}
            </span>
          ))}
        </p>
      </div>
    </Scene>
  );
};

/* ---- Details: the little things people tap ---- */

export const DetailsScene: React.FC<SceneProps & { detail: Detail }> = ({ on, playing, detail }) => {
  const beat = useBeat(on && playing, 3000, detail);
  return (
    <Scene on={on} className={s.scene}>
      <div key={`${on}-${detail}-${beat}`} className={s.detail}>
        <svg viewBox="0 0 600 440">
          {detail === 'switch' && (
            <>
              <rect className={s.track} x="60" y="110" width="480" height="230" rx="115" />
              <circle className={s.thumb} cx="425" cy="225" r="92" />
            </>
          )}
          {detail === 'like' && (
            <>
              {Array.from({ length: 12 }, (_, i) => (
                <g key={i} className={s.fixed} transform={`rotate(${i * 30} 300 222)`}>
                  <rect className={s.ray} x="293" y="6" width="14" height="44" data-gold={i % 2 === 1} />
                </g>
              ))}
              <path className={s.heartBase} d="M300 350C130 250 160 130 235 130c35 0 55 22 65 42 10-20 30-42 65-42 75 0 105 120-65 220z" />
              <path className={s.heart} d="M300 350C130 250 160 130 235 130c35 0 55 22 65 42 10-20 30-42 65-42 75 0 105 120-65 220z" />
            </>
          )}
          {detail === 'loading' && (
            <>
              <circle className={s.loadBase} cx="300" cy="220" r="150" />
              <circle className={s.load} cx="300" cy="220" r="150" pathLength={1} />
              <circle className={s.loaded} cx="300" cy="220" r="171" />
              <path className={s.bigTick} d="M222 226l54 54 104-116" pathLength={1} />
            </>
          )}
          {detail !== 'loading' && <path className={s.pointer} d={detail === 'switch' ? 'M440 250v120l30-27 21 50 29-12-21-50h42z' : 'M352 262v120l30-27 21 50 29-12-21-50h42z'} />}
        </svg>
      </div>
    </Scene>
  );
};

/* ---- What you get ---- */

export const IncludedScene: React.FC<SceneProps & { name: string; open: Delivery }> = ({ on, playing, name, open }) => (
  <Scene on={on} className={s.scene}>
    <div key={`${on}-${open}`} className={s.handover} data-open={open}>
      {open === 'web' && (
        <div className={s.browser}>
          <div className={s.chrome}>
            <i />
            <i />
            <i />
          </div>
          <div className={s.page}>
            <p style={{ fontSize: `${fitWords(name, 50, 6.4)}em` }}>{name}</p>
          </div>
          <span className={s.webButton}>Say hello</span>
          <span className={s.webDot} />
        </div>
      )}
      {open === 'video' && (
        <div className={s.video}>
          <p style={{ fontSize: `${fitWords(name, 50, 9.5)}em` }}>{name}</p>
          <span>
            <Play />
          </span>
          <div />
        </div>
      )}
      {open === 'templates' &&
        [name, 'New this week', 'Open late Friday'].map((text, i) => (
          <div key={text} className={s.template} style={at(i)}>
            <i />
            <p style={{ fontSize: `${fitName(text, 42, 4.6)}em` }}>
              <span>{text}</span>
            </p>
          </div>
        ))}
      {open === 'rules' && <Guidelines name={name} playing={playing} />}
    </div>
  </Scene>
);
