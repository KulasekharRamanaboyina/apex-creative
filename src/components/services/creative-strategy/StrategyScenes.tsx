import React from 'react';
import { Check, Heart, MapPin, X } from 'lucide-react';
import { Scene, fitName } from '../story/Scene';
import {
  ATTENTIONS,
  CHANNELS,
  GOALS,
  NERVES,
  OUTPUTS,
  type Attention,
  type Axis,
  type Campaign,
  type ChannelId,
  type GoalId,
  type Nerve,
  type Output,
} from './content';
import s from './Strategy.module.css';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

interface SceneProps {
  on: boolean;
  campaign: Campaign;
  name: string;
}

/* ---- People: a crowd, and the one person in it who is most likely to say yes ---- */

const CROWD = 40;
/** Who else in the crowd is like them, so the group moves when the business changes. */
const LIT: Record<string, number[]> = {
  cafe: [21, 28, 30, 39],
  furniture: [20, 29, 31],
  gym: [28, 31, 39],
  bakery: [20, 28, 30, 39],
};

/** Head, neck and a face that looks from what they want to what worries them. */
const Face: React.FC<{ ears?: boolean }> = ({ ears = true }) => (
  <>
    <path className={s.shade} d="M120 136H160V190H120Z" />
    {ears && <path d="M87 104A11 11 0 0 1 109 104A11 11 0 0 1 87 104M171 104A11 11 0 0 1 193 104A11 11 0 0 1 171 104" />}
    <rect x="98" y="46" width="84" height="106" rx="42" />
    <g className={s.look}>
      <g className={s.blink}>
        <circle className={s.ink} cx="123" cy="102" r="5.5" />
        <circle className={s.ink} cx="157" cy="102" r="5.5" />
      </g>
      <path className={s.line} d="M141 106L137 118H143" />
      <g className={s.smile}>
        <path className={s.line} d="M114 90Q123 83 131 89M149 89Q157 83 166 90" />
        <path className={s.line} d="M125 128Q140 141 155 128" />
      </g>
      <g className={s.frown}>
        <path className={s.line} d="M114 91L131 84M149 84L166 91" />
        <path className={s.line} d="M128 134Q140 125 152 134" />
      </g>
    </g>
  </>
);

const BODY = 'M24 274V244A66 66 0 0 1 90 178H190A66 66 0 0 1 256 244V274Z';
const SHORT_HAIR = 'M92 98C84 48 112 30 144 32C180 34 194 62 188 98C184 80 174 70 152 72C128 74 104 72 92 98Z';

/** Who each campaign is for, told by their hair, clothes and what they carry. */
const FIGURES: Record<string, React.ReactNode> = {
  cafe: (
    <>
      <path className={s.ink} d={BODY} />
      <path className={s.goldLine} strokeWidth="13" d="M84 176V274M196 176V274" />
      <Face />
      <path className={s.ink} d="M94 82A46 48 0 0 1 186 82Z" />
      <circle className={s.ink} cx="140" cy="28" r="11" />
      <rect className={s.dark} x="89" y="70" width="102" height="18" />
      <path d="M100 160Q140 180 180 160V188Q140 206 100 188ZM154 188H180V238H154Z" />
    </>
  ),
  furniture: (
    <>
      <g transform="translate(90 85) scale(.69)">
        <rect className={s.ink} x="82" y="34" width="116" height="140" rx="54" />
        <path className={s.jumper} d={BODY} />
        <path className={s.line} strokeWidth="9" d="M30 226H250M24 252H256" />
        <Face ears={false} />
        <path className={s.ink} d="M97 92C96 56 118 44 140 44C164 44 184 58 183 92C160 88 132 84 120 66C116 80 108 88 97 92Z" />
      </g>
      <g transform="translate(-3 85) scale(.69)">
        <path className={s.ink} d={BODY} />
        <Face />
        <path className={s.ink} d={SHORT_HAIR} />
        <path d="M112 172Q140 198 168 172L174 182Q140 212 106 182Z" />
      </g>
    </>
  ),
  gym: (
    <>
      <path className={s.ink} d="M92 92A18 18 0 0 1 90 62A20 20 0 0 1 108 36A22 22 0 0 1 144 26A22 22 0 0 1 176 38A20 20 0 0 1 190 64A18 18 0 0 1 188 92Z" />
      <path d={BODY} />
      <path className={s.ink} d="M84 178H108Q112 214 140 214Q168 214 172 178H196Q190 226 206 274H74Q90 226 84 178Z" />
      <Face />
      <path className={s.dark} d="M102 70H178L183 85H97Z" />
      <path className={s.towel} stroke="#080908" strokeWidth="4.5" d="M104 164H78Q66 170 66 184V262H98V186ZM176 164H202Q214 170 214 184V262H182V186Z" />
    </>
  ),
  bakery: (
    <>
      <circle className={s.ink} cx="140" cy="22" r="19" />
      <path className={s.ink} d={BODY} />
      <path d="M108 176H172L140 236Z" />
      <Face />
      <path className={s.ink} d="M94 100C86 54 110 34 140 34C170 34 194 54 186 100C182 74 162 66 140 58C118 66 98 74 94 100Z" />
      <path className={s.line} strokeWidth="5" d="M107 102A16 16 0 1 0 139 102A16 16 0 1 0 107 102M141 102A16 16 0 1 0 173 102A16 16 0 1 0 141 102" />
      <path className={s.goldLine} strokeWidth="7" d="M104 178L140 232L176 178" />
      <path className={s.towel} d="M118 230H162V270H118Z" />
      <path className={s.line} strokeWidth="5" d="M128 246H152M128 257H144" />
    </>
  ),
};

export const AudienceScene: React.FC<SceneProps> = ({ on, campaign }) => {
  const { who, wants, worries, find } = campaign.audience;
  return (
    <Scene on={on} className={s.scene}>
      {/* Remounted for each business: starts with everyone, then narrows down to one again */}
      <div key={campaign.id} className={s.audience}>
        <div className={s.crowd}>
          {Array.from({ length: CROWD }, (_, i) => (
            <svg key={i} viewBox="0 0 40 60" data-lit={LIT[campaign.id].includes(i)} style={at(i)}>
              <circle cx="20" cy="13" r="12" />
              <path d="M0 60V48A20 20 0 0 1 40 48V60Z" />
            </svg>
          ))}
        </div>

        <div className={s.chosen}>
          <i className={s.arch} />
          <svg viewBox="0 0 280 272" className={s.figure}>
            {FIGURES[campaign.id]}
          </svg>
          <div className={`${s.bubble} ${s.wants}`}>
            <span>Wants</span>
            <strong>{wants}</strong>
          </div>
          <div className={`${s.bubble} ${s.worries}`}>
            <span>Worries about</span>
            <strong>{worries}</strong>
          </div>
        </div>

        <div className={s.who}>
          <p style={{ fontSize: `${fitName(who, 58, 4.9)}em` }}>{who}</p>
          <span>
            <MapPin strokeWidth={2.5} />
            Find them: {find.charAt(0).toLowerCase() + find.slice(1)}
          </span>
          <b className={s.everyone}>Everyone</b>
        </div>
      </div>
    </Scene>
  );
};

/* ---- Gap: what people choose instead, and the corner nobody has taken ---- */

export const GapScene: React.FC<SceneProps & { axis: Axis }> = ({ on, campaign, name, axis }) => (
  <Scene on={on} className={s.scene}>
    <div className={s.map}>
      <i className={s.across} />
      <i className={s.up} />
      {campaign.rivals.map((rival, i) => (
        <span key={i} className={s.rival} style={{ ...at(i), left: `${axis.spots[i][0]}%`, bottom: `${axis.spots[i][1]}%` }}>
          <span>{rival}</span>
        </span>
      ))}

      {/* Remounted for each map, so the empty corner is found again */}
      <div key={`${campaign.id}-${axis.id}`} className={s.corner} data-open={axis.open}>
        <b className={s.empty}>Nobody here</b>
        <div className={s.claim}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={campaign.image} alt="" decoding="async" draggable={false} />
          <div>
            <p>{axis.claim}</p>
            <b style={{ fontSize: `${fitName(name, 22, 1.6)}em` }}>{name}</b>
          </div>
        </div>
      </div>

      {axis.ends.map((end, i) => (
        <span key={i} className={s.end} data-end={['left', 'right', 'bottom', 'top'][i]}>
          {end}
        </span>
      ))}
    </div>
  </Scene>
);

/* ---- Idea: the same thought with more or less nerve ---- */

export const IdeaScene: React.FC<SceneProps & { nerve: Nerve }> = ({ on, campaign, name, nerve }) => {
  const pick = NERVES.find((n) => n.id === nerve) ?? NERVES[1];
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.billboard}>
        <div className={s.boardPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={campaign.id} src={campaign.image} alt="" decoding="async" draggable={false} />
        </div>
        <div className={s.boardCopy} data-nerve={nerve}>
          <p key={`${campaign.id}-${nerve}`}>{campaign.ideas[nerve]}</p>
          <b style={{ fontSize: `${fitName(name, 26, 2.2)}em` }}>{name}</b>
        </div>
        <div className={s.meter}>
          <span className={s.levels}>
            {[1, 2, 3].map((n) => (
              <i key={n} data-full={n <= pick.level} />
            ))}
          </span>
          <b key={nerve}>{pick.verdict}</b>
        </div>
      </div>
    </Scene>
  );
};

/* ---- Message: the more time people have, the more they get ---- */

export const MessageScene: React.FC<SceneProps & { attention: Attention }> = ({ on, campaign, attention }) => {
  const time = ATTENTIONS.find((a) => a.id === attention) ?? ATTENTIONS[0];
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.message} data-level={time.level}>
        <div className={s.clock}>
          <b>{time.label}</b>
          <span>{time.where}</span>
        </div>
        <div className={s.first}>
          <p>{campaign.ideas.brave}</p>
        </div>
        <div className={s.second}>
          <p>{campaign.support}</p>
        </div>
        <div className={s.third}>
          {campaign.proof.map((point) => (
            <span key={point}>
              <Check strokeWidth={4} />
              {point}
            </span>
          ))}
        </div>
      </div>
    </Scene>
  );
};

/* ---- Plan: four pieces, each saying one thing. The goal decides which one leads ---- */

const WEEKS = [1, 2, 3, 4, 5, 6];

const Piece: React.FC<{ id: ChannelId; campaign: Campaign; name: string }> = ({ id, campaign, name }) => {
  // eslint-disable-next-line @next/next/no-img-element
  const photo = <img src={campaign.image} alt="" decoding="async" draggable={false} />;
  switch (id) {
    case 'posters':
      return (
        <>
          <p>{campaign.ideas.brave}</p>
          {photo}
        </>
      );
    case 'social':
      return (
        <>
          <span className={s.by}>{name}</span>
          {photo}
          <span className={s.comment}>
            <Heart fill="currentColor" />
            {campaign.says.comment}
          </span>
        </>
      );
    case 'email':
      return (
        <>
          <span className={s.by}>{name}</span>
          <p>{campaign.says.subject}</p>
          <span className={s.mailText}>{campaign.support}</span>
        </>
      );
    case 'website':
      return (
        <>
          <span className={s.address}>
            <i />
          </span>
          {photo}
          <b>{campaign.says.button}</b>
        </>
      );
  }
};

export const PlanScene: React.FC<SceneProps & { goal: GoalId }> = ({ on, campaign, name, goal }) => {
  const plan = GOALS.find((g) => g.id === goal) ?? GOALS[0];
  const others = CHANNELS.filter((c) => c.id !== plan.lead);
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.plan}>
        {CHANNELS.map((channel, i) => (
          <div
            key={channel.id}
            className={s.channel}
            data-slot={channel.id === plan.lead ? 'lead' : others.indexOf(channel)}
            style={at(i)}
          >
            <div className={s.piece} data-channel={channel.id}>
              <Piece id={channel.id} campaign={campaign} name={name} />
            </div>
            <div className={s.job}>
              <b>{channel.name}</b>
              <span>{channel.job}</span>
              {/* Remounted for each goal, so the weeks fill in again */}
              <div key={goal} className={s.weeks}>
                <em>Weeks</em>
                {WEEKS.map((week) => (
                  <i key={week} data-live={plan.weeks[channel.id].includes(week)} style={at(week)}>
                    {week}
                  </i>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Scene>
  );
};

/* ---- Brief: numbered lines on one page, and the same numbers on the piece made from them ---- */

/** Says which line of the brief this part came from. */
const Mark: React.FC<{ n: number }> = ({ n }) => <i className={s.mark}>{n}</i>;

const Made: React.FC<{ output: Output; campaign: Campaign; name: string }> = ({ output, campaign, name }) => {
  // eslint-disable-next-line @next/next/no-img-element
  const photo = <img src={campaign.image} alt="" decoding="async" draggable={false} />;
  const idea = campaign.ideas.brave;
  switch (output) {
    case 'poster':
      return (
        <>
          <div className={s.headline} style={at(0)}>
            <Mark n={3} />
            <p>{idea}</p>
          </div>
          <div className={s.photo}>{photo}</div>
          <div className={s.foot} style={at(1)}>
            <Mark n={4} />
            <span>{campaign.proof[0]}</span>
            <b style={{ fontSize: `${fitName(name, 26, 1.9)}em` }}>{name}</b>
          </div>
        </>
      );
    case 'video':
      return (
        <>
          <div className={s.frame} style={at(0)}>
            <Mark n={2} />
            <p>{campaign.truth}</p>
            <span>0:00</span>
          </div>
          <div className={s.frame} style={at(1)}>
            {photo}
            <Mark n={3} />
            <p style={{ fontSize: `${fitName(idea, 28, 3.2)}em` }}>{idea}</p>
            <span>0:05</span>
          </div>
          <div className={s.frame} style={at(2)}>
            {photo}
            <Mark n={4} />
            <p>{campaign.proof[0]}</p>
            <span>0:12</span>
          </div>
        </>
      );
    case 'email':
      return (
        <>
          <div className={s.to} style={at(0)}>
            <Mark n={1} />
            <span>To: {campaign.audience.who}</span>
          </div>
          <div className={s.photo}>{photo}</div>
          <div className={s.headline} style={at(1)}>
            <Mark n={3} />
            <p>{idea}</p>
          </div>
          <div className={s.reasons} style={at(2)}>
            <Mark n={4} />
            <ul>
              {campaign.proof.map((point) => (
                <li key={point}>
                  <Check strokeWidth={4} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <b className={s.button}>{campaign.says.button}</b>
        </>
      );
  }
};

export const BriefScene: React.FC<SceneProps & { output: Output }> = ({ on, campaign, name, output }) => {
  const uses = OUTPUTS.find((o) => o.id === output)?.uses ?? [];
  const lines = [
    ['Who', campaign.audience.who],
    ['Truth', campaign.truth],
    ['Idea', campaign.ideas.brave],
    ['Proof', campaign.proof[0]],
  ];
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.briefing}>
        <div className={s.brief}>
          <div className={s.briefHead}>
            <b>The brief</b>
            <span>{name}</span>
          </div>
          <dl>
            {/* Remounted for each piece, so the lines it uses light up again */}
            {lines.map(([label, value], i) => (
              <div key={`${label}-${output}`} data-used={uses.includes(i + 1)} style={at(uses.indexOf(i + 1))}>
                {uses.includes(i + 1) && <i className={s.lit} />}
                <dt>
                  <Mark n={i + 1} />
                  {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt>
                <i className={s.mark}>
                  <X strokeWidth={4} />
                </i>
                Never
              </dt>
              <dd>{campaign.dont}</dd>
            </div>
          </dl>
        </div>

        <div key={`${campaign.id}-${output}`} className={s.made} data-output={output}>
          <Made output={output} campaign={campaign} name={name} />
        </div>
      </div>
    </Scene>
  );
};
