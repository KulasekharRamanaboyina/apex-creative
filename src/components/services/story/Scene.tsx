import React from 'react';
import s from './Scene.module.css';

/** One step's picture on the stage. `className` carries the page's own type styles. */
export const Scene: React.FC<{ on: boolean; className?: string; children: React.ReactNode }> = ({ on, className = '', children }) => (
  <div className={`${s.scene} ${className}`} data-on={on} aria-hidden>
    <div className={s.board}>{children}</div>
  </div>
);

/** Shrinks long names so they stay on one line: the em size that fits `width` em. */
export const fitName = (name: string, width: number, max: number) => Math.min(max, width / (Array.from(name).length * 0.64));

/** Sizes a name by its longest word, so it can wrap but never break. */
export const fitWords = (text: string, room: number, max: number) =>
  Math.min(max, room / (Math.max(...text.split(/\s+/).map((w) => Array.from(w).length)) * 0.72));
