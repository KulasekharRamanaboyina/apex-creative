'use client';

import React from 'react';
import { FILMS, clipsFor, lengthOf, small } from './content';
import { fitWords } from '../story/Scene';
import { Shots } from './Shots';
import { useFilmClock } from './useFilmClock';
import { voiceWave } from './waves';
import s from './Video.module.css';

const CLIPS = clipsFor('steady');
const REEL = FILMS.flatMap(() => CLIPS);
const LENGTH = lengthOf(CLIPS);
const WAVE = voiceWave(CLIPS);
/** The films in a row, with one more at each end so the loop has no seam. */
const TRACK = [FILMS.length - 1, ...FILMS.keys(), 0];

/** The hero image: a film playing, and the timeline it's cut on running underneath. */
export const HeroCut: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typed }) => {
  const { rootRef, index } = useFilmClock(REEL, on && playing);
  const at = Math.floor(index / CLIPS.length);
  const clip = REEL[index];
  const film = FILMS[at];
  const line = clip.shot === null ? typed || film.name : film.shots[clip.shot].line;

  return (
    <div ref={rootRef} className={s.hero} data-on={on} data-playing={playing} aria-hidden>
      <div className={s.heroScreen}>
        {/* The next film is already here, so its first shot is ready */}
        {[film, FILMS[(at + 1) % FILMS.length]].map((f, i) => (
          <div key={f.id} className={s.layer} data-spare={i === 1}>
            <Shots film={f} clip={clip} />
          </div>
        ))}
        <p
          key={index}
          className={s.heroLine}
          data-card={clip.shot === null}
          style={{ fontSize: `min(${fitWords(line, 88, 17).toFixed(2)}cqi, 34cqb)` }}
        >
          {line.split(' ').map((word, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties}>
              {word}{' '}
            </span>
          ))}
        </p>
      </div>

      <div className={s.heroTracks}>
        <div className={s.strip} data-t style={{ '--secs': LENGTH, '--films': FILMS.length } as React.CSSProperties}>
          {TRACK.map((f, n) => (
            <div key={n} className={s.stripFilm}>
              {CLIPS.map((c, i) => (
                <div key={i} className={s.stripClip} style={{ flexGrow: c.secs }} data-active={n === at + 1 && i === index % CLIPS.length}>
                  <span>{c.shot === null ? 'Title' : FILMS[f].shots[c.shot].line}</span>
                  <div>
                    {c.shot === null ? (
                      <b style={{ '--fit': `${fitWords(typed || FILMS[f].name, 22, 22).toFixed(2)}cqi` } as React.CSSProperties}>{typed || FILMS[f].name}</b>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={small(FILMS[f].shots[c.shot].image)} alt="" decoding="async" draggable={false} />
                    )}
                  </div>
                </div>
              ))}
              <div className={s.stripWave}>
                {WAVE.map((v, i) => (
                  <i key={i} style={{ height: `${Math.max(v, 0.08) * 100}%` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={s.heroHead}>
          <span data-clock>0:00.0</span>
        </div>
      </div>
    </div>
  );
};
