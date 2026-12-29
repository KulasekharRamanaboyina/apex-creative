'use client';

import React, { useRef, useState } from 'react';
import { ChevronsLeftRight, Heart, MousePointer2, ShoppingBag } from 'lucide-react';
import { Scene, fitName } from '../story/Scene';
import {
  CAMERA,
  FRONT,
  FRONT_PHOTO,
  LENS,
  LIGHTS,
  PRODUCTS,
  RETOUCHES,
  SIDE,
  SIDE_PHOTO,
  SIDE_SMALL,
  SPOTS,
  ZOOM,
  type Backdrop,
  type Delivery,
  type Light,
  type Range,
  type Retouch,
  type Spot,
  type Use,
} from './content';
import { Marks } from './Marks';
import { fitLines, toLines } from '../story/lines';
import { Product } from './Product';
import s from './Photo.module.css';

const vars = (v: Record<`--${string}`, string | number>) => v as React.CSSProperties;
const at = (i: number) => vars({ '--i': i });

interface SceneProps {
  on: boolean;
  playing: boolean;
}

/** Where the mouse is over an element, in percent. Touch keeps scrolling the page. */
const usePointer = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  return {
    ref,
    point,
    onPointerMove: (e: React.PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (e.pointerType !== 'mouse' || !box) return;
      const within = (n: number) => Math.min(100, Math.max(0, n));
      setPoint({ x: within(((e.clientX - box.left) / box.width) * 100), y: within(((e.clientY - box.top) / box.height) * 100) });
    },
    onPointerLeave: () => setPoint(null),
  };
};

/* ---- Light: one lamp, moved around ---- */

export const LightScene: React.FC<SceneProps & { light: Light }> = ({ on, light }) => {
  const { ref, point, ...pointer } = usePointer();
  const lamp = point ?? LIGHTS.find((l) => l.id === light) ?? LIGHTS[0];
  // Turned to face the product; the board is 60 by 44
  const turn = (Math.atan2((50 - lamp.y) * 0.44, (50 - lamp.x) * 0.6) * 180) / Math.PI;
  return (
    <Scene on={on} className={s.scene}>
      <div
        ref={ref}
        className={s.light}
        data-from={point ? 'hand' : light}
        style={vars({ '--x': lamp.x, '--y': lamp.y, '--turn': `${turn.toFixed(1)}deg`, '--photo': `url(${FRONT.src})` })}
        {...pointer}
      >
        <i className={s.glow} />
        <i className={s.lamp} />
        <svg viewBox="-60 -60 120 120" className={s.softbox}>
          <linearGradient id="studio-ray" gradientUnits="userSpaceOnUse" x1="22" x2="560" y1="0" y2="0">
            <stop stopColor="#ffc900" stopOpacity="0.32" />
            <stop offset="1" stopColor="#ffc900" stopOpacity="0" />
          </linearGradient>
          <path d="M22 -40L560 -210V210L22 40Z" fill="url(#studio-ray)" />
          <path d="M-52 -9h22v18h-22z" fill="#f5f3ef" />
          <path d="M-32 -13L16 -40V40L-32 13Z" fill="#3a3c38" />
          <path d="M-32 -13L16 -40M-32 0H16M-32 13L16 40" stroke="#f5f3ef" strokeWidth="2.5" />
          <path d="M14 -42h9v84h-9z" fill="#ffc900" />
          <path d="M23 -42h3v84h-3z" fill="#ffffff" />
        </svg>
        <i className={s.cast} />
        <i className={s.unlit} />
        <i className={s.lit} />
      </div>
    </Scene>
  );
};

/* ---- Backdrop: same product, three sets ---- */

export const BackdropScene: React.FC<SceneProps & { backdrop: Backdrop }> = ({ on, playing, backdrop }) => (
  <Scene on={on} className={s.scene}>
    <div className={s.set} data-set={backdrop} data-playing={playing}>
      {backdrop === 'bold' && (
        <div className={s.bold}>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={s.wave} style={at(i)} />
          ))}
          <i className={s.disc} />
        </div>
      )}
      {backdrop === 'dramatic' && (
        <div className={s.dramatic}>
          <i className={s.beam} />
          <i className={s.pool} />
          <svg viewBox="0 0 320 92" className={s.plinth}>
            <path d="M0 20V72a160 20 0 0 0 320 0V20z" fill="#d2cfc7" />
            <ellipse cx="160" cy="20" rx="160" ry="20" fill="#ffffff" />
          </svg>
        </div>
      )}
      <i className={s.floorShadow} />
      <Product item={FRONT} h={31} className={s.setProduct} />
    </div>
  </Scene>
);

/* ---- Detail: closer and closer ---- */

export const DetailScene: React.FC<SceneProps & { spot: Spot }> = ({ on, spot }) => {
  const { ref, point, ...pointer } = usePointer();
  // The mouse looks around by hand, across the part of the photo the product fills
  const { x, y } = point
    ? { x: 0.42 + (point.x / 100) * 0.47, y: 0.12 + (point.y / 100) * 0.78 }
    : (SPOTS.find((p) => p.id === spot) ?? SPOTS[0]);
  // Keeps the photo's edges out of the frame
  const from = (n: number) => Math.min(1 - 1 / ZOOM, Math.max(0, n - 0.5 / ZOOM));
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.detail} data-hand={point !== null}>
        <div ref={ref} className={s.frame} {...pointer}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIDE_PHOTO}
            alt=""
            className={s.zoomed}
            style={{ transform: `scale(${ZOOM}) translate(${-from(x) * 100}%, ${-from(y) * 100}%)` }}
          />
        </div>
        <div className={s.map}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SIDE_SMALL} alt="" />
          <i style={{ width: `${100 / ZOOM}%`, height: `${100 / ZOOM}%`, transform: `translate(${from(x) * ZOOM * 100}%, ${from(y) * ZOOM * 100}%)` }} />
        </div>
      </div>
    </Scene>
  );
};

/* ---- Retouch: wipe the dust away ---- */

export const RetouchScene: React.FC<SceneProps & { retouch: Retouch; half: boolean }> = ({ on, retouch, half }) => {
  const { ref, point, ...pointer } = usePointer();
  const cut = point?.x ?? (half ? 50 : (RETOUCHES.find((r) => r.id === retouch)?.cut ?? 50));
  return (
    <Scene on={on} className={s.scene}>
      <div className={s.retouch}>
        <div ref={ref} className={s.frame} data-hand={point !== null} style={vars({ '--cut': `${cut}%` })} {...pointer}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FRONT_PHOTO} alt="" className={s.dull} />
          <Marks className={s.marks} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FRONT_PHOTO} alt="" className={s.finished} />
          <span className={s.beforeTag} data-shown={cut > 25}>Before</span>
          <span className={s.afterTag} data-shown={cut < 75}>After</span>
          <i className={s.divider}>
            <ChevronsLeftRight />
          </i>
        </div>
      </div>
    </Scene>
  );
};

/* ---- Range: everything in line ---- */

export const RangeScene: React.FC<SceneProps & { range: Range }> = ({ on, range }) => (
  <Scene on={on} className={s.scene}>
    <div className={s.range} data-range={range}>
      {PRODUCTS.map(({ item, h, off }, i) => (
        <div
          key={item.src}
          className={s.tile}
          style={vars({
            '--i': i,
            '--turn': `${off.turn}deg`,
            '--size': off.size,
            '--dx': `${off.x}em`,
            '--dy': `${off.y}em`,
            '--back': off.back,
            '--light': off.light,
          })}
        >
          <Product item={item} h={h} />
        </div>
      ))}
    </div>
  </Scene>
);

/* ---- Uses: the same photo, out in the world ---- */

export const UsesScene: React.FC<SceneProps & { name: string; use: Use }> = ({ on, playing, name, use }) => (
  <Scene on={on} className={s.scene}>
    <div key={`${on}-${use}`} className={s.uses} data-playing={playing}>
      {use === 'shop' && (
        <div className={s.shop}>
          <p style={{ fontSize: `${fitName(name, 36, 2.6)}em` }}>{name}</p>
          <span className={s.bag}>
            <ShoppingBag />
            <i>1</i>
          </span>
          <div className={s.shopPhoto}>
            <Product item={FRONT} h={24} />
          </div>
          <div className={s.thumbs}>
            <i>
              <Product item={FRONT} h={6.4} />
            </i>
            <i>
              <Product item={SIDE} h={6.4} />
            </i>
            <i style={{ backgroundImage: `url(${SIDE_SMALL})` }} />
          </div>
          <div className={s.shopText}>
            <b>Studio headphones</b>
            <span>Soft cushions. Big sound.</span>
            <em>Add to bag</em>
          </div>
          <MousePointer2 className={s.pointer} />
        </div>
      )}
      {use === 'social' && (
        <>
          <div className={s.nextPost} data-side="left">
            <Product item={LENS} h={22} />
          </div>
          <div className={s.nextPost} data-side="right">
            <Product item={CAMERA} h={16} />
          </div>
          <div className={s.post}>
          <div className={s.postHead}>
            <i>{Array.from(name)[0]}</i>
            <b style={{ fontSize: `${fitName(name, 20, 1.9)}em` }}>{name}</b>
          </div>
          <div className={s.postPhoto}>
            <Product item={SIDE} h={25} />
            {[0, 1, 2, 3, 4].map((i) => (
              <Heart key={i} className={s.float} style={at(i)} />
            ))}
            <Heart className={s.heart} />
          </div>
          <span>Monday, meet your match.</span>
          </div>
        </>
      )}
      {use === 'billboard' && (
        <div className={s.billboard}>
          <svg viewBox="0 0 1400 300" preserveAspectRatio="none" className={s.city}>
            <path d="M0 300V150h90V90h110v80h70V40h120v130h60v-60h130v190zM640 300V120h90V60h130v100h70V20h40V0h30v20h50v140h90v-50h130v60h130v130z" />
          </svg>
          <i className={s.post1} />
          <i className={s.post2} />
          <div className={s.sign}>
            <p style={{ fontSize: `${Math.min(8, fitLines(toLines(name), 28, 22))}em` }}>
              {toLines(name).map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </p>
          </div>
          <Product item={SIDE} h={33} className={s.signProduct} />
          <i className={s.street} />
          <svg viewBox="0 0 150 52" className={s.car}>
            <path d="M4 40V26q0-5 6-6l26-4L52 4h46l22 14 20 4q6 1 6 8v10z" fill="#f5f3ef" />
            <path d="M46 17l11-8h15v8zM78 9h18l13 8H78z" fill="#080908" />
            <path d="M140 25h7v6h-7z" fill="#ffc900" />
            <circle cx="35" cy="40" r="11" fill="#080908" stroke="#f5f3ef" strokeWidth="4" />
            <circle cx="114" cy="40" r="11" fill="#080908" stroke="#f5f3ef" strokeWidth="4" />
          </svg>
        </div>
      )}
    </div>
  </Scene>
);

/* ---- What you get ---- */

export const IncludedScene: React.FC<SceneProps & { name: string; open: Delivery }> = ({ on, playing, name, open }) => (
  <Scene on={on} className={s.scene}>
    <div key={`${on}-${open}`} className={s.included} data-open={open} data-playing={playing}>
      {open === 'shop' &&
        [FRONT, SIDE].map((item, i) => (
          <div key={item.src} className={s.plain} style={at(i)}>
            <Product item={item} h={25} />
          </div>
        ))}
      {open === 'cutouts' && (
        <div className={s.clear}>
          <Product item={SIDE} h={35} />
        </div>
      )}
      {open === 'closeups' &&
        SPOTS.map((p, i) => (
          <div
            key={p.id}
            className={s.strip}
            style={{ ...at(i), backgroundImage: `url(${SIDE_PHOTO})`, backgroundPosition: `${p.x * 124 - 12}% ${p.y * 134 - 17}%` }}
          />
        ))}
      {open === 'campaign' && (
        <div className={s.campaign}>
          <i />
          <Product item={FRONT} h={31} />
          <p style={{ fontSize: `${fitName(name, 52, 5.4)}em` }}>{name}</p>
        </div>
      )}
    </div>
  </Scene>
);
