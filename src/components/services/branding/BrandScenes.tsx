import React from 'react';
import { Check, Heart, MessageCircle, X } from 'lucide-react';
import { MISUSES, SAME_AGAIN, type Brand, type BrandColours, type LogoStyle, type Misuse, type Place, type ToneId } from './content';
import { Mark, fitName } from './Mark';
import s from './Brand.module.css';

const Scene: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => (
  <div className={s.scene} data-on={on} aria-hidden>
    <div className={s.board}>{children}</div>
  </div>
);

/** The logo as it's used: mark plus name, or the name alone. */
const Logo: React.FC<{ style: LogoStyle; brand: Brand; name: string; width?: number; max?: number }> = ({
  style,
  brand,
  name,
  width = 24,
  max = 3.4,
}) => (
  <span className={s.logo}>
    {style !== 'word' && <Mark style={style} symbol={brand.symbol} name={name} />}
    <b style={{ fontSize: `${fitName(name, width, max)}em` }}>{name}</b>
  </span>
);

/* ---- Idea: a wall of the same words, and one that says something ---- */

export const IdeaScene: React.FC<{ on: boolean; brand: Brand; name: string; colours: BrandColours }> = ({ on, brand, name, colours }) => (
  <Scene on={on}>
    <div key={brand.id} className={s.crowd}>
      {SAME_AGAIN.map((word, i) => (
        <span key={word} style={{ '--i': i, gridArea: `${Math.floor(i / 4) + 1} / ${(i % 4) + 1}` } as React.CSSProperties}>
          {word}
        </span>
      ))}
      <div className={s.idea} style={{ backgroundColor: colours.main, color: colours.on }}>
        <p>{brand.idea}</p>
        <Logo style="symbol" brand={brand} name={name} max={2.1} />
      </div>
    </div>
  </Scene>
);

/* ---- Logo: drawn large, then tested small ---- */

export const LogoScene: React.FC<{ on: boolean; brand: Brand; name: string; colours: BrandColours; style: LogoStyle }> = ({
  on,
  brand,
  name,
  colours: c,
  style,
}) => {
  const small = style === 'word' ? 'initial' : style;
  return (
    <Scene on={on}>
      <div className={s.logoGrid}>
        <div key={`${brand.id}-${style}-${on}`} className={s.drawing} style={{ backgroundColor: c.paper, color: c.onPaper ?? c.main }}>
          <i className={s.guides} />
          {style !== 'word' && <Mark style={style} symbol={brand.symbol} name={name} draw />}
          <b style={{ fontSize: `${fitName(name, 33, style === 'word' ? 6.4 : 4)}em`, color: c.ink }}>{name}</b>
        </div>
        <div className={s.use} style={{ backgroundColor: c.main, color: c.on }}>
          <Mark style={small} symbol={brand.symbol} name={name} />
          <span>App icon</span>
        </div>
        <div className={s.use} style={{ backgroundColor: '#080908', color: '#ffffff' }}>
          <Mark style={small} symbol={brand.symbol} name={name} />
          <span>One colour</span>
        </div>
        <div className={`${s.use} ${s.tab}`}>
          <span className={s.tabName} style={{ color: c.onPaper ?? c.main }}>
            <Mark style={small} symbol={brand.symbol} name={name} />
            <b>{name}</b>
          </span>
          <span>Browser tab</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---- Colour: how much of each, and whether it can be read ---- */

const channel = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG contrast ratio, rounded down so it never flatters. */
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (Math.floor(((hi + 0.05) / (lo + 0.05)) * 10) / 10).toFixed(1);
};

export const ColourScene: React.FC<{ on: boolean; brand: Brand; name: string; colours: BrandColours }> = ({ on, brand, name, colours: c }) => (
  <Scene on={on}>
    <div key={c.id} className={s.bars}>
      <div style={{ '--grow': 5.4, '--i': 0, backgroundColor: c.main, color: c.on } as React.CSSProperties}>
        <Mark style="symbol" symbol={brand.symbol} name={name} className={s.cropped} />
        <strong>60%</strong>
        <b>The one they remember</b>
        <span>{c.main}</span>
      </div>
      <div style={{ '--grow': 3.4, '--i': 1, backgroundColor: c.paper, color: c.ink } as React.CSSProperties}>
        <em>
          Aa
          <span>
            <Check strokeWidth={4} /> {contrast(c.paper, c.ink)} to 1 contrast. Easy to read.
          </span>
        </em>
        <strong>30%</strong>
        <b>Room to breathe</b>
        <span>{c.paper}</span>
      </div>
      <div style={{ '--grow': 1.9, '--i': 2, backgroundColor: c.accent, color: c.ink } as React.CSSProperties}>
        <strong>10%</strong>
        <b>A spark</b>
        <span>{c.accent}</span>
      </div>
    </div>
  </Scene>
);

/* ---- Voice: a poster in the chosen tone ---- */

export const VoiceScene: React.FC<{ on: boolean; brand: Brand; name: string; colours: BrandColours; tone: ToneId }> = ({
  on,
  brand,
  name,
  colours: c,
  tone,
}) => (
  <Scene on={on}>
    <div className={s.poster} style={{ color: c.ink }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={brand.id} src={brand.image} alt="" decoding="async" draggable={false} />
      <p key={`${brand.id}-${tone}`} data-tone={tone}>
        {brand.lines[tone].split('|').map((line, i) => (
          <span key={i} style={{ '--i': i, backgroundColor: c.paper } as React.CSSProperties}>
            {line}
          </span>
        ))}
      </p>
      <div className={s.signOff} style={{ backgroundColor: c.main, color: c.on }}>
        <Logo style="symbol" brand={brand} name={name} max={2.6} />
      </div>
    </div>
  </Scene>
);

/* ---- In use: the chosen place is large, the others wait beside it ---- */

export const PlacesScene: React.FC<{ on: boolean; brand: Brand; name: string; colours: BrandColours; style: LogoStyle; place: Place }> = ({
  on,
  brand,
  name,
  colours: c,
  style,
  place,
}) => {
  const small = style === 'word' ? 'initial' : style;
  const mark = <Mark style={small} symbol={brand.symbol} name={name} />;
  const rest = (['sign', 'bag', 'phone'] as const).filter((p) => p !== place);
  const slot = (p: Place) => (p === place ? 'main' : p === rest[0] ? 'top' : 'bottom');
  const vars = { '--main': c.main, '--on': c.on, '--paper': c.paper, '--ink': c.ink, '--accent': c.accent, '--mark': c.onPaper ?? c.main } as React.CSSProperties;

  return (
    <Scene on={on}>
      <div className={s.places} style={vars}>
        <div className={s.place} data-slot={slot('sign')} data-place="sign">
          <div className={s.shop}>
            <div className={s.fascia}>
              {style !== 'word' && mark}
              <b style={{ fontSize: `${fitName(name, 21, 3)}em` }}>{name}</b>
            </div>
            <div className={s.awning} />
            <div className={s.window}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.image} alt="" decoding="async" draggable={false} />
            </div>
            <div className={s.door}>{mark}</div>
          </div>
        </div>

        <div className={s.place} data-slot={slot('bag')} data-place="bag">
          <div className={s.carrier}>
            {mark}
            <b style={{ fontSize: `${fitName(name, 17, 2.2)}em` }}>{name}</b>
          </div>
        </div>

        <div className={s.place} data-slot={slot('phone')} data-place="phone">
          <div className={s.phone}>
            <div className={s.profile}>
              <span className={s.avatar}>{mark}</span>
              <b style={{ fontSize: `${fitName(name, 11, 1.4)}em` }}>{name}</b>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brand.image} alt="" decoding="async" draggable={false} />
            <div className={s.actions}>
              <Heart fill="currentColor" />
              <MessageCircle strokeWidth={2.25} />
            </div>
            <p>{brand.lines.friendly.replaceAll('|', ' ')}</p>
            <div className={s.nextPost}>{mark}</div>
          </div>
        </div>
      </div>
    </Scene>
  );
};

/* ---- Rules: the right way next to the way people get it wrong ---- */

export const RulesScene: React.FC<{ on: boolean; brand: Brand; name: string; colours: BrandColours; style: LogoStyle; misuse: Misuse }> = ({
  on,
  brand,
  name,
  colours: c,
  style,
  misuse,
}) => {
  const rule = MISUSES.find((m) => m.id === misuse) ?? MISUSES[0];
  const logo = (
    <span className={s.stacked}>
      {style !== 'word' && <Mark style={style} symbol={brand.symbol} name={name} />}
      <b style={{ fontSize: `${fitName(name, 17, style === 'word' ? 3.4 : 2.6)}em` }}>{name}</b>
    </span>
  );
  return (
    <Scene on={on}>
      <div className={s.rules}>
        <div className={s.right} style={{ backgroundColor: c.paper, color: c.onPaper ?? c.main }}>
          <span className={s.clear}>{logo}</span>
          <i className={s.verdict}>
            <Check strokeWidth={4} />
          </i>
        </div>
        <div className={s.wrong} data-misuse={misuse}>
          <span className={s.bent} style={{ color: c.onPaper ?? c.main }}>
            {logo}
          </span>
          <span className={s.clutter}>
            <b>SALE</b>
            <b>NEW!</b>
            <b>50% OFF</b>
          </span>
          <i key={misuse} className={s.verdict}>
            <X strokeWidth={4} />
          </i>
        </div>
        <p key={rule.id}>{rule.rule}</p>
      </div>
    </Scene>
  );
};
