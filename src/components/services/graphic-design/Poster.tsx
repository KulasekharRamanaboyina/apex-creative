import React from 'react';
import type { Format, Order, Palette, Plate, Subject, Volume } from './content';
import { PATHS, PIECES, drift, poseOf } from './shapes';
import s from './Graphic.module.css';

export type View = 'hero' | 'solo' | 'print' | Format;

/**
 * The one poster that stays on the stage for the whole page. Every step only
 * changes how it's set, so it moves from one version to the next.
 */
export const Poster: React.FC<{
  view: View;
  subject: Subject;
  name: string;
  colours: Pick<Palette, 'ground' | 'main' | 'second'>;
  order?: Order;
  volume?: Volume;
  showGrid?: boolean;
  plate?: Plate;
  /** Pieces are out of sight until the splash screen has lifted. */
  ready: boolean;
}> = ({ view, subject, name, colours, order = 'grid', volume = 'speak', showGrid = false, plate, ready }) => {
  const loose = order === 'loose';
  const longest = Math.max(...subject.words.map((w) => w.length));

  return (
    <div
      className={s.poster}
      data-view={view}
      data-volume={volume}
      data-loose={loose}
      style={
        {
          '--ground': colours.ground,
          '--main': colours.main,
          '--second': colours.second,
          // The headline's size when its longest word fills one unit of width
          '--fit': 1 / (longest * 0.68),
        } as React.CSSProperties
      }
    >
      <svg className={s.art} viewBox="0 0 600 600">
        {PIECES.map((piece, i) => {
          const p = poseOf(subject.id, piece.id);
          const d = loose ? drift(p) : { x: 0, y: 0, r: 0 };
          const size = ready ? 1 : 0;
          return (
            <path
              key={piece.id}
              d={PATHS[piece.kind]}
              className={s[p.role]}
              style={{
                transform: `translate(${p.x + d.x}px, ${p.y + d.y}px) rotate(${p.r + d.r}deg) scale(${p.sx * size}, ${p.sy * size})`,
                transitionDelay: `${i * 16}ms`,
              }}
            />
          );
        })}
      </svg>

      <div className={s.top}>
        <span>{name}</span>
        <span>{subject.when}</span>
      </div>
      <p className={s.headline}>
        {subject.words.map((word, i) => (
          <span key={i}>
            <span key={word}>{word}</span>
          </span>
        ))}
      </p>

      <i className={s.grid} data-on={showGrid} />
      {/* The roller passes each time a new ink goes on */}
      {plate && <i key={plate} className={s.roller} />}
    </div>
  );
};
