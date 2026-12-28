import React from 'react';
import { small, type Clip, type Film } from './content';
import s from './Video.module.css';

/** Sizes a name by its longest word, so it can wrap but never break. */
export const fitWords = (text: string, room: number, max: number) =>
  Math.min(max, room / (Math.max(...text.split(/\s+/).map((w) => Array.from(w).length)) * 0.72));

/** The film's picture. All shots are on the page, so a cut never waits for an image. */
export const Shots: React.FC<{ film: Film; clip: Clip; name?: string; room?: number }> = ({ film, clip, name, room = 52 }) => (
  <>
    {film.shots.map((shot, i) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={shot.image}
        className={s.shot}
        src={shot.image}
        alt=""
        decoding="async"
        draggable={false}
        data-active={clip.shot === i}
        data-close={clip.shot === i && clip.close === true}
        style={{ '--x': `${shot.focus * 100}%`, backgroundImage: `url("${small(shot.image)}")` } as React.CSSProperties}
      />
    ))}
    <div className={s.card} data-active={clip.shot === null}>
      {name && <p style={{ fontSize: `${fitWords(name, room, 9)}em`, maxWidth: `${room / fitWords(name, room, 9)}em` }}>{name}</p>}
    </div>
  </>
);
