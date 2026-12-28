import React from 'react';
import { Check, MousePointer2 } from 'lucide-react';
import type { Business } from './content';
import s from './WordsScene.module.css';

/** What a visitor has worked out, and the second it lands. */
const ANSWERS = [
  { label: 'What you do', at: 1 },
  { label: 'Who it’s for', at: 2 },
  { label: 'What to do next', at: 3 },
];

const delay = (seconds: number) => ({ '--at': `${seconds}s` }) as React.CSSProperties;

/** The words step: a vague headline is crossed out and a clear one takes its place, against a five-second count. */
export const WordsScene: React.FC<{ on: boolean; business: Business }> = ({ on, business }) => (
  <div className={s.scene} data-on={on} aria-hidden>
    {/* Remounted to play again for another business */}
    <div key={business.id} className={s.board}>
      <p className={s.vague}>
        <span>{business.vague}</span>
      </p>

      <div className={s.main}>
        <p className={s.headline} data-short={business.headline.length < 24}>
          {business.headline.split(' ').map((word, i) => (
            <React.Fragment key={i}>
              <span className={s.word}>
                <span className={word === business.keyword ? s.key : undefined} style={delay(0.4 + i * 0.09)}>
                  {word}
                </span>
              </span>{' '}
            </React.Fragment>
          ))}
        </p>
      </div>

      <div className={s.next}>
        <p className={s.who}>{business.who}</p>
        <span className={s.action}>
          {business.action}
          <MousePointer2 className={s.pointer} strokeWidth={1.25} />
        </span>
      </div>

      <div className={s.clock}>
        <span className={s.count}>
          <span>
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <b key={n}>{n}</b>
            ))}
          </span>
        </span>
        <span className={s.unit}>sec</span>
        <span className={s.answers}>
          {ANSWERS.map((a) => (
            <span key={a.label} className={s.answer} style={delay(a.at)}>
              <span className={s.tick}>
                <Check strokeWidth={4} />
              </span>
              {a.label}
            </span>
          ))}
        </span>
      </div>
    </div>
  </div>
);
