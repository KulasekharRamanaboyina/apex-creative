'use client';

import React from 'react';
import board from '../story/Scene.module.css';
import {
  SHAPES,
  STEP,
  TAKES,
  clipsFor,
  small,
  type Caption,
  type Film,
  type Grade,
  type Mix,
  type Pace,
  type Shape,
} from './content';
import { fitWords } from '../story/Scene';
import { Shots } from './Shots';
import { useFilmClock } from './useFilmClock';
import { musicWave, voiceWave } from './waves';
import s from './Video.module.css';

const MODES: Record<number, string> = {
  [STEP.takes]: 'takes',
  [STEP.pace]: 'pace',
  [STEP.sound]: 'sound',
  [STEP.colour]: 'colour',
  [STEP.captions]: 'captions',
  [STEP.sizes]: 'sizes',
};

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

export const Wave: React.FC<{ label: string; bars: number[] }> = ({ label, bars }) => (
  <div className={s.wave}>
    {bars.map((v, i) => (
      <i key={i} style={{ '--v': v } as React.CSSProperties} />
    ))}
    <span>{label}</span>
  </div>
);

/** What came back from the shoot: four good takes among the ones that didn't work. */
const Takes: React.FC<{ film: Film }> = ({ film }) => (
  <div key={film.id} className={s.takes}>
    {TAKES.map((take, i) => (
      <div key={i} className={s.take} data-fault={take.fault ?? 'none'} style={at(i)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={small(film.shots[take.shot].image)} alt="" decoding="async" draggable={false} />
        {take.note ? (
          <span>{take.note}</span>
        ) : (
          <svg viewBox="0 0 40 40">
            <path d="M10 21l7 7 14-16" />
          </svg>
        )}
      </div>
    ))}
  </div>
);

/**
 * The editing suite: one film on a monitor, with its timeline below. It stays put from
 * step to step; each step opens up a different part of it.
 */
export const Suite: React.FC<{
  on: boolean;
  step: number;
  playing: boolean;
  film: Film;
  name: string;
  pace: Pace;
  mix: Mix;
  grade: Grade;
  caption: Caption;
  shape: Shape;
}> = ({ on, step, playing, film, name, pace, mix, grade, caption, shape }) => {
  const mode = MODES[step] ?? 'pace';
  const clips = clipsFor(pace);
  const { rootRef, index, seek, hold } = useFilmClock(clips, on && playing);
  const clip = clips[index];
  const shot = clip.shot === null ? null : film.shots[clip.shot];
  const size = SHAPES.find((o) => o.id === shape) ?? SHAPES[0];
  const words = mode === 'captions' ? caption : mode === 'sound' ? 'small' : 'none';

  return (
    <div className={`${board.scene} ${s.scene}`} data-on={on}>
      <div className={board.board}>
        <div ref={rootRef} className={s.suite} data-mode={mode} data-playing={playing}>
          {mode === 'takes' && <Takes film={film} />}

          <div className={s.monitor} aria-hidden>
            <div className={s.layer} data-grade={mode === 'colour' ? grade : undefined} data-dim={mode === 'sizes'}>
              <Shots film={film} clip={clip} name={mode === 'sizes' ? undefined : name} />
            </div>

            {mode === 'colour' && (
              <React.Fragment key={grade}>
                <div className={`${s.layer} ${s.camera}`} data-grade="camera">
                  <Shots film={film} clip={clip} name={name} />
                </div>
                <div className={s.split} />
                <span className={s.tag}>Camera</span>
                <span className={s.tag} data-side="right">Finished</span>
              </React.Fragment>
            )}

            {mode === 'sizes' && (
                <div className={s.window} data-shape={shape} style={{ '--f': shot?.focus ?? 0.5 } as React.CSSProperties}>
                  <div>
                    <Shots film={film} clip={clip} name={name} room={size.room} />
                  </div>
                </div>
            )}

            {shot && words !== 'none' && (
              <p
                key={`${index}-${words}`}
                className={words === 'big' ? s.big : s.small}
                style={words === 'big' ? { fontSize: `${fitWords(shot.line, 52, 10.5)}em` } : undefined}
              >
                {words === 'big' ? shot.line.split(' ').map((w, i) => <span key={i} style={at(i)}>{w}</span>) : <span>{shot.line}</span>}
              </p>
            )}

            {mode === 'pace' && (
              <span className={s.tag}>
                Clip {index + 1} of {clips.length}
              </span>
            )}
          </div>
          {mode === 'sizes' && <span className={s.use} key={shape}>{size.use}</span>}

          <div className={s.timeline}>
            <div className={s.lines} aria-hidden>
              {clips.map((c, i) => {
                // A quick cut has two clips to a line: the words sit over both
                if (i > 0 && clips[i - 1].shot === c.shot) return null;
                const secs = clips.reduce((sum, d) => sum + (d.shot === c.shot ? d.secs : 0), 0);
                return (
                  <span key={i} style={{ flexGrow: secs }} data-active={clip.shot === c.shot} data-title={c.shot === null}>
                    {c.shot === null ? '' : film.shots[c.shot].line}
                  </span>
                );
              })}
            </div>
            <div key={`${film.id}-${pace}`} className={s.clips} aria-hidden>
              {clips.map((c, i) => (
                <div key={i} className={s.clip} style={{ ...at(i), flexGrow: c.secs }} data-active={i === index} data-title={c.shot === null}>
                  {c.shot === null ? (
                    <b style={{ fontSize: `${fitWords(name, 9.6, 1.8)}em` }}>{name}</b>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={small(film.shots[c.shot].image)}
                      alt=""
                      decoding="async"
                      draggable={false}
                      data-close={c.close === true}
                      style={{ '--x': `${film.shots[c.shot].focus * 100}%` } as React.CSSProperties}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className={s.waves} aria-hidden>
              <Wave label="Voice" bars={voiceWave(clips, mix)} />
              <Wave label="Music" bars={musicWave(clips, mix)} />
              <div className={s.unplayed} data-t />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              defaultValue={0}
              aria-label="Position in the film"
              onChange={(e) => seek(Number(e.target.value) / 100)}
              onPointerDown={() => hold(true)}
              onPointerUp={() => hold(false)}
              onPointerCancel={() => hold(false)}
              onBlur={() => hold(false)}
            />
            <div className={s.playhead} data-t aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
};
