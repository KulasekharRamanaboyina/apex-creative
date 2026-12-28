import React from 'react';
import { Lock } from 'lucide-react';
import { STEP, type Business, type Device, type Layout } from './content';
import s from './BuildStage.module.css';

export const toDomain = (name: string) =>
  `${name.toLowerCase().replace(/&/g, 'and').replace(/[^\p{L}\p{N}]/gu, '') || 'yourbusiness'}.com`;

/** Text that shows as a grey bar per line until the words step. */
const Slot: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <span className={`${s.slot} ${className}`}>
    <span>{children}</span>
  </span>
);

const Photo: React.FC<{ src: string; className?: string; children?: React.ReactNode }> = ({
  src,
  className = '',
  children,
}) => (
  <div className={`${s.photo} ${s.block} ${className}`}>
    <svg className={s.cross} preserveAspectRatio="none" viewBox="0 0 100 100">
      <path d="M0 0 100 100M100 0 0 100" vectorEffect="non-scaling-stroke" />
    </svg>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img key={src} src={src} alt="" decoding="async" draggable={false} />
    {children}
  </div>
);

/** One screen (desktop, tablet or phone) showing the sample website. */
export const SampleSite: React.FC<{
  device: Device;
  step: number;
  name: string;
  layout: Layout;
  business: Business;
  loadRun: number;
}> = ({ device, step, name, layout, business, loadRun }) => {
  const live = step === STEP.launch;
  return (
    <div
      className={s.frame}
      data-device={device}
      data-step={step}
      data-drawn={step >= STEP.plan}
      data-worded={step >= STEP.words}
      data-coloured={step >= STEP.look}
    >
      <div className={s.window}>
        <div className={s.chrome}>
          <span className={s.address}>
            {live && <Lock className={s.lock} strokeWidth={2.5} />}
            <span>{step === STEP.blank ? 'New page' : toDomain(name)}</span>
          </span>
          {device === 'desktop' && (
            <span className={s.status} data-live={live}>
              {live ? 'Live' : 'Draft'}
            </span>
          )}
        </div>

        <div className={s.viewport}>
          <div key={loadRun} className={s.page} data-layout={layout} data-loading={loadRun > 0}>
            <div className={s.top}>
              <div className={`${s.nav} ${s.block}`}>
                <Slot className={s.logo}>{name}</Slot>
                <span className={s.links}>
                  {business.links.map((l) => (
                    <Slot key={l}>{l}</Slot>
                  ))}
                </span>
                <span className={s.burger} />
              </div>

              <div className={s.hero}>
                <div className={s.copy}>
                  <div className={`${s.headline} ${s.block}`}>
                    <Slot>{business.headline}</Slot>
                    <i className={s.tag}>What you do</i>
                  </div>
                  <div className={`${s.sub} ${s.block}`}>
                    <Slot>{business.sub}</Slot>
                  </div>
                  <div className={`${s.action} ${s.block}`}>
                    <Slot>{business.action}</Slot>
                    <i className={s.tag}>The one action</i>
                  </div>
                </div>
                <Photo src={business.image} className={s.lead}>
                  <i className={s.tag}>Your real work</i>
                </Photo>
              </div>
            </div>

            <div className={s.cards}>
              {business.cards.map((c) => (
                <div key={c.title} className={s.card}>
                  <Photo src={c.image} />
                  <Slot>{c.title}</Slot>
                </div>
              ))}
            </div>

            <div className={s.band}>
              <Slot className={s.closing}>{business.closing}</Slot>
              <span className={s.bandAction}>
                <Slot>{business.action}</Slot>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
