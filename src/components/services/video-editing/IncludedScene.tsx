import React from 'react';
import { Play } from 'lucide-react';
import { Scene } from '../story/Scene';
import { INCLUDED, clipsFor, type Delivery, type Film } from './content';
import { fitWords } from './Shots';
import { Wave } from './Suite';
import { musicWave, roomWave, voiceWave } from './waves';
import s from './Video.module.css';

const CLIPS = clipsFor('steady');
const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** What gets handed over, one picture per item in the list beside it. */
export const IncludedScene: React.FC<{ on: boolean; film: Film; name: string; open: Delivery }> = ({ on, film, name, open }) => (
  <Scene on={on} className={s.scene}>
    <div key={INCLUDED.find((d) => d.id === open)?.id} className={s.handover} data-open={open}>
      {open === 'film' && (
        <div className={s.full}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={film.shots[3].image} alt="" decoding="async" draggable={false} />
          <span className={s.play}>
            <Play />
          </span>
          <p style={{ fontSize: `${fitWords(name, 42, 6)}em`, maxWidth: `${48 / fitWords(name, 42, 6)}em` }}>{name}</p>
        </div>
      )}
      {open === 'shorts' &&
        [15, 30, 60].map((secs, i) => (
          <div key={secs} className={s.short} style={at(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={film.shots[i + 1].image}
              alt=""
              decoding="async"
              draggable={false}
              style={{ objectPosition: `${film.shots[i + 1].focus * 100}% 50%` }}
            />
            <p>{secs}</p>
            <span>seconds</span>
          </div>
        ))}
      {open === 'captions' &&
        [...film.shots.map((shot) => shot.line), name].map((line, i) => (
          <div key={line} className={s.cue} style={at(i)}>
            <span>0:0{i * 2}</span>
            <p style={{ fontSize: `${Math.min(5, 44 / (Array.from(line).length * 0.66))}em` }}>{line}</p>
          </div>
        ))}
      {open === 'sound' && (
        <>
          <Wave label="Voice" bars={voiceWave(CLIPS)} />
          <Wave label="Music" bars={musicWave(CLIPS, 'loud')} />
          <Wave label="Effects" bars={roomWave()} />
        </>
      )}
    </div>
  </Scene>
);
