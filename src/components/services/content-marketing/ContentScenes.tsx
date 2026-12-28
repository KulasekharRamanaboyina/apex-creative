import React from 'react';
import { Mail, MessageCircle, Play, Search, StickyNote } from 'lucide-react';
import { Scene, fitName } from '../story/Scene';
import { Marked } from './Marked';
import { AGES, INCLUDED, PACES, type Age, type Angle, type Cut, type Delivery, type Edit, type Item, type Pace, type Topic } from './content';
import s from './Content.module.css';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

interface SceneProps {
  on: boolean;
  topic: Topic;
  name: string;
}

/* ---- Question: what people type, and the one worth answering ---- */

export const QuestionScene: React.FC<SceneProps> = ({ on, topic }) => (
  <Scene on={on} className={s.scene}>
    <div key={topic.id} className={s.search}>
      <div className={s.box}>
        <Search strokeWidth={3} />
        <p style={{ fontSize: `${fitName(topic.questions[0], 47, 3.4)}em` }}>
          <span>{topic.questions[0]}</span>
        </p>
      </div>
      <ul>
        {/* The picked question sits second, among the ones people also ask */}
        {[1, 0, 2, 3].map((q, i) => (
          <li key={q} data-picked={q === 0} style={at(i)}>
            {q === 0 ? <Marked text={`*${topic.questions[q]}*`} /> : topic.questions[q]}
            {q === 0 && (
              <svg viewBox="0 0 400 100" preserveAspectRatio="none">
                <path d="M60 14C160 2 330 4 382 34C412 66 300 94 170 95C60 95 2 76 8 46C14 20 110 6 236 8" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  </Scene>
);

/* ---- Headline: the dull one crossed out, a better one written over it ---- */

export const HeadlineScene: React.FC<SceneProps & { angle: Angle }> = ({ on, topic, name, angle }) => {
  const words = topic.headlines[angle].replaceAll('*', '');
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.headline}>
        <p className={s.bland}>
          <span>{topic.bland}</span>
        </p>
        <p key={`${topic.id}-${angle}`} className={s.better} style={{ '--size': words.length > 34 ? 8 : words.length > 26 ? 8.8 : 10 } as React.CSSProperties}>
          <Marked text={topic.headlines[angle]} />
        </p>
        <div className={s.byline}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={topic.image} alt="" decoding="async" draggable={false} />
          <span>By {name}</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---- Edit: the waffle goes, and what's left gets bigger ---- */

export const DraftScene: React.FC<SceneProps & { edit: Edit }> = ({ on, topic, name, edit }) => (
  <Scene on={on} className={s.scene}>
    <div className={s.sheet} data-edit={edit}>
      {topic.draft.map((line, i) => (
        <p key={`${topic.id}-${i}`} data-waffle={line.waffle === true} style={at(i)}>
          <span>{line.text.replace('{name}', name)}</span>
        </p>
      ))}
    </div>
  </Scene>
);

/* ---- Reuse: one article cut into strips, each strip a piece of its own ---- */

export const ReuseScene: React.FC<SceneProps & { cut: Cut }> = ({ on, topic, name, cut }) => {
  const [first, second, third] = topic.draft.filter((d) => !d.waffle).map((d) => d.text);
  const strips = [
    { label: 'Post', icon: <MessageCircle strokeWidth={2.5} />, text: topic.headlines.surprising.replaceAll('*', '') },
    { label: 'Email', icon: <Mail strokeWidth={2.5} />, text: first },
    { label: 'Video', icon: <Play strokeWidth={2.5} />, text: second },
    { label: 'Tip card', icon: <StickyNote strokeWidth={2.5} />, text: third },
  ];
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.strips} data-cut={cut === 'cut'}>
        {strips.map((strip, i) => (
          <div key={strip.label} className={s.strip} style={at(i)}>
            {i === 2 && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={topic.image} alt="" decoding="async" draggable={false} />
            )}
            <span className={s.kind}>
              {strip.icon}
              {strip.label}
            </span>
            <p>{strip.text}</p>
          </div>
        ))}
        <span className={s.owner}>By {name}</span>
      </div>
    </Scene>
  );
};

/* ---- Rhythm: a month on the wall, ticked off as it goes out ---- */

const ICONS = { Post: MessageCircle, Email: Mail, Video: Play };
const ANGLE_ORDER: Angle[] = ['surprising', 'useful', 'honest', 'surprising'];

const Entry: React.FC<{ item: Item; week: number; topic: Topic }> = ({ item, week, topic }) => {
  if (item === 'Article')
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={topic.image} alt="" decoding="async" draggable={false} />
        <p>{topic.headlines[ANGLE_ORDER[week]].replaceAll('*', '')}</p>
      </>
    );
  const Icon = ICONS[item];
  return (
    <>
      <Icon strokeWidth={2.5} />
      <span>{item}</span>
    </>
  );
};

export const RhythmScene: React.FC<SceneProps & { pace: Pace }> = ({ on, topic, name, pace }) => {
  const plan = PACES.find((p) => p.id === pace) ?? PACES[1];
  const entries = plan.weeks.flatMap((week, w) =>
    Object.entries(week).map(([day, item]) => ({ week: w, day: Number(day), item: item as Item })),
  );
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.calendar}>
        <div className={s.calendarHead}>
          <b>{name}</b>
          <span key={pace}>
            <Marked text={`*${entries.length} pieces* this month`} />
          </span>
        </div>
        <div className={s.month}>
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className={s.day} style={{ gridArea: `${Math.floor(i / 5) + 1} / ${(i % 5) + 1}` }}>
              {Math.floor(i / 5) * 7 + (i % 5) + 1}
            </span>
          ))}
          {/* Remounted for each pace, so the month fills up and gets ticked off again */}
          {entries.map((e, i) => (
            <div
              key={`${topic.id}-${pace}-${e.week}-${e.day}`}
              className={s.entry}
              data-item={e.item}
              style={{ ...at(i), gridArea: `${e.week + 1} / ${e.day} / auto / span ${e.item === 'Article' ? 2 : 1}` }}
            >
              <Entry item={e.item} week={e.week} topic={topic} />
              <svg className={s.tick} viewBox="0 0 40 32">
                <path d="M4 17C8 20 11 24 14 29C19 18 26 9 37 3" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
};

/* ---- Results: an advert and an article, and the people each one brings in ---- */

const CROWD = 36;
const Crowd: React.FC<{ here: number }> = ({ here }) => (
  <div className={s.crowd}>
    {Array.from({ length: CROWD }, (_, i) => (
      <svg key={i} viewBox="0 0 40 60" data-here={i < here} style={at(i)}>
        <circle cx="20" cy="13" r="12" />
        <path d="M0 60V48A20 20 0 0 1 40 48V60Z" />
      </svg>
    ))}
  </div>
);

export const LastScene: React.FC<SceneProps & { age: Age }> = ({ on, topic, name, age }) => {
  const now = AGES.find((a) => a.id === age) ?? AGES[0];
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.versus}>
        <div className={s.verdict}>
          <p key={age}>{now.note}</p>
          <span>Example only</span>
        </div>
        <div className={s.side} data-over={now.advert === 0}>
          <span className={s.sideName}>An advert</span>
          <div className={s.ad}>
            <span>Sponsored</span>
            <p>This week only!</p>
            <b>{name}</b>
            <svg viewBox="0 0 100 60" preserveAspectRatio="none">
              <path d="M8 8C34 22 64 40 93 53M91 7C66 20 36 40 7 54" />
            </svg>
          </div>
          <Crowd here={now.advert} />
        </div>
        <div className={s.side}>
          <span className={s.sideName}>A useful article</span>
          <div className={s.found}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={topic.image} alt="" decoding="async" draggable={false} />
            <p>
              <Marked text={topic.headlines.surprising} />
            </p>
          </div>
          <Crowd here={now.article} />
        </div>
      </div>
    </Scene>
  );
};

/* ---- What you get: four folders, one open at a time ---- */

const Inside: React.FC<{ id: Delivery; topic: Topic; name: string }> = ({ id, topic, name }) => {
  // eslint-disable-next-line @next/next/no-img-element
  const photo = <img src={topic.image} alt="" decoding="async" draggable={false} />;
  const lines = topic.draft.filter((d) => !d.waffle).map((d) => d.text);
  switch (id) {
    case 'plan':
      return (
        <>
          <p>What to publish next</p>
          <ol>
            {topic.questions.map((q, i) => (
              <li key={q}>
                <b>{i + 1}</b>
                <span>
                  {q}
                  <small>{['Article and posts', 'Email', 'Short video', 'Article and posts'][i]}</small>
                </span>
              </li>
            ))}
          </ol>
        </>
      );
    case 'article':
      return (
        <>
          <div className={s.photo}>{photo}</div>
          <p>
            <Marked text={topic.headlines.surprising} />
          </p>
          <span>{lines.join(' ')}</span>
        </>
      );
    case 'guide':
      return (
        <>
          <span>{name}</span>
          <p>All we know about {topic.subject}.</p>
          <div className={s.photo}>{photo}</div>
          <span>A guide to download and keep</span>
        </>
      );
    case 'posts':
      return (
        <>
          <div className={s.postCard}>
            <div className={s.photo}>{photo}</div>
            <p>{lines[1]}</p>
          </div>
          <div className={s.mailCard}>
            <span>From {name}</span>
            <p>{topic.questions[0]}</p>
            <span>{lines[0]}</span>
          </div>
        </>
      );
  }
};

export const IncludedScene: React.FC<SceneProps & { open: Delivery }> = ({ on, topic, name, open }) => (
  <Scene on={on} className={s.scene}>
    <div className={s.folders}>
      {INCLUDED.map((item, i) => (
        <div key={item.id} className={s.folder} data-id={item.id} data-open={item.id === open} style={at(i)}>
          <b className={s.spine}>{item.title}</b>
          <div className={s.inside}>
            <Inside id={item.id} topic={topic} name={name} />
          </div>
        </div>
      ))}
    </div>
  </Scene>
);
