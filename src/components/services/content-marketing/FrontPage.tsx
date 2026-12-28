'use client';

import React, { useEffect, useState } from 'react';
import { Marked } from './Marked';
import { TOPICS } from './content';
import s from './Content.module.css';

/** The hero image: the visitor's own newspaper. A new issue comes out every few seconds. */
export const FrontPage: React.FC<{ on: boolean; playing: boolean; name: string }> = ({ on, playing, name: typed }) => {
  const [issue, setIssue] = useState(0);
  useEffect(() => {
    if (!on || !playing) return;
    const timer = window.setInterval(() => setIssue((n) => n + 1), 4600);
    return () => window.clearInterval(timer);
  }, [on, playing]);

  const topic = TOPICS[issue % TOPICS.length];
  const name = typed || topic.name;

  return (
    <div className={s.front} data-on={on} aria-hidden>
      <p className={s.masthead} style={{ '--letters': Math.max(Array.from(name).length, 6) } as React.CSSProperties}>
        {name}
      </p>
      <div className={s.dateline}>
        <span>Straight answers</span>
        <span>No. {(issue % TOPICS.length) + 1}</span>
      </div>
      <div key={topic.id} className={s.lead}>
        <p className={s.leadHead}>
          <Marked text={topic.headlines.surprising} />
        </p>
        <div className={s.leadPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={topic.image} alt="" decoding="async" draggable={false} />
        </div>
        <div className={s.columns}>
          <b>{topic.questions[0]}</b>
          {topic.draft.filter((d) => !d.waffle).map((d) => (
            <span key={d.text}>{d.text} </span>
          ))}
        </div>
      </div>
    </div>
  );
};
