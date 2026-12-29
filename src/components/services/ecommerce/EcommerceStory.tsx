'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  Chapter,
  Choices,
  Lead,
  RelatedServices,
  STAGE_SLOT,
  STORY_GRID,
  StoryHero,
  useChapterStep,
  useReducedMotionSetting,
  type StoryProps,
} from '../story/StoryParts';
import { useTurns } from '../story/useTurns';
import { usePreloaderDone } from '@/lib/preloader';
import { ShopStage } from './ShopStage';
import {
  AISLES,
  INCLUDED,
  LEGS,
  LOADS,
  PAYS,
  STEP,
  STOCKS,
  TINTS,
  type Aisle,
  type Delivery,
  type Leg,
  type Load,
  type Pay,
  type Stock,
  type Tint,
} from './content';

/**
 * /services/ecommerce. Works like the other service stories: the page is a small shop,
 * and one order goes from the shelf to the front door. The colour picked in step two
 * stays with it.
 */
export const EcommerceStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [aisle, setAisle] = useState<Aisle>('all');
  const [tint, setTint] = useState<Tint>('gold');
  const [load, setLoad] = useState<Load>('one');
  const [pay, setPay] = useState<Pay>('phone');
  const [stock, setStock] = useState<Stock>('plenty');
  const [leg, setLeg] = useState<Leg>('packed');
  const [open, setOpen] = useState<Delivery>('shop');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(AISLES, aisle, setAisle, turns(STEP.browse), 2600);
  useTurns(TINTS, tint, setTint, turns(STEP.choose), 2400);
  useTurns(LOADS, load, setLoad, turns(STEP.bag), 2600);
  useTurns(PAYS, pay, setPay, turns(STEP.pay), 4400);
  useTurns(STOCKS, stock, setStock, turns(STEP.stock), 3000);
  useTurns(LEGS, leg, setLeg, turns(STEP.send), 3000);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <ShopStage
              step={chapterStep ?? STEP.browse}
              inHero={chapterStep === null}
              name={name}
              aisle={aisle}
              tint={tint}
              load={load}
              pay={pay}
              stock={stock}
              leg={leg}
              open={open}
              reduceMotion={reduceMotion}
              ready={ready}
              player={{ playing, toggle: () => setPlaying((p) => !p) }}
            />
          </div>

          <div ref={contentRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
            <StoryHero
              pillarName={pillarName}
              pillarHref={pillarHref}
              lines={['Open', 'all', 'night']}
              intro="A shop with no queue, no closing time and room for everyone. We design it, build it and connect it to your stock."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#browse', label: 'Step inside' }}
              ready={ready}
            />

            <Chapter id="browse" step={STEP.browse} title={'Find it\u00a0fast'}>
              <Lead>
                Nobody digs through a messy shop. We sort yours the way people look for things, so what they came for is one tap away.
              </Lead>
              <Choices
                label="Looking for"
                options={AISLES}
                value={aisle}
                onChange={(o) => {
                  setAisle(o.id);
                  take(STEP.browse);
                }}
              />
            </Chapter>

            <Chapter id="choose" step={STEP.choose} title={'Let them\u00a0play'}>
              <Lead>
                A product page should feel like picking something up. Big pictures, clear choices, no surprises. Pick a colour, and we’ll keep it for you.
              </Lead>
              <Choices
                label="Your colour"
                options={TINTS}
                value={tint}
                onChange={(o) => {
                  setTint(o.id);
                  take(STEP.choose);
                }}
              />
            </Chapter>

            <Chapter id="bag" step={STEP.bag} title={'Keep the bag\u00a0close'}>
              <Lead>
                It slides in over the shop, so nobody loses their place. And a little nudge towards free delivery does no harm.
              </Lead>
              <Choices
                label="In the bag"
                options={LOADS}
                value={load}
                onChange={(o) => {
                  setLoad(o.id);
                  take(STEP.bag);
                }}
              />
            </Chapter>

            <Chapter id="pay" step={STEP.pay} title={'Make paying\u00a0easy'}>
              <Lead>
                Everyone has a favourite way to pay. We set up the ones your customers use, and keep the steps between bag and receipt to a minimum.
              </Lead>
              <Choices
                label="Pay"
                options={PAYS}
                value={pay}
                onChange={(o) => {
                  setPay(o.id);
                  take(STEP.pay);
                }}
              />
            </Chapter>

            <Chapter id="stock" step={STEP.stock} title={'Only sell what you\u00a0have'}>
              <Lead>
                The shop and your stock room talk to each other. When something runs low you hear about it, and nobody buys what isn’t there.
              </Lead>
              <Choices
                label="On the rail"
                options={STOCKS}
                value={stock}
                onChange={(o) => {
                  setStock(o.id);
                  take(STEP.stock);
                }}
              />
            </Chapter>

            <Chapter id="send" step={STEP.send} title={'All the way\u00a0home'}>
              <Lead>
                The sale isn’t over when they pay. Every order comes with updates, so nobody has to ask where it is.
              </Lead>
              <Choices
                label="The order is"
                options={LEGS}
                value={leg}
                onChange={(o) => {
                  setLeg(o.id);
                  take(STEP.send);
                }}
              />
            </Chapter>

            <Chapter id="included" step={STEP.included} title={'What you\u00a0get'}>
              <Lead>Pick one to see it.</Lead>
              <ul className="mt-8 max-w-xl border-t-2 border-[var(--ab-fg)]">
                {INCLUDED.map((item, i) => (
                  <li key={item.id} className="border-b border-[var(--ab-line)]">
                    <button
                      type="button"
                      aria-expanded={item.id === open}
                      onClick={() => {
                        setOpen(item.id);
                        take(STEP.included);
                      }}
                      className="group relative block w-full cursor-pointer py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                    >
                      {/* A line runs along the top of the open one */}
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 -top-[3px] h-1 origin-left bg-[var(--ab-gold)] transition-transform duration-700 motion-reduce:transition-none ${
                          item.id === open ? '' : 'scale-x-0'
                        } ${i === 0 ? '' : 'mt-px'}`}
                      />
                      <span className="block font-heading text-xl font-black tracking-tight underline-offset-4 group-hover:underline sm:text-2xl">
                        {item.title}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none ${
                          item.id === open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                        }`}
                      >
                        <span className="block min-h-0 overflow-hidden text-base leading-relaxed text-[var(--ab-muted)] sm:text-lg">
                          <span className="block pt-2">{item.text}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--ab-muted)]">
                There&apos;s no fixed package. We shape the work around your goals, timeline and budget.
              </p>
            </Chapter>

            <Chapter
              id="start"
              step={STEP.send}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={fitsTitle ? `Ready to open, ${name}?` : 'Ready to open?'}
            >
              <Lead>Tell us what you sell, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.send} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
