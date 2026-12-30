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
import { ErpStage } from './ErpStage';
import {
  INCLUDED,
  ITEMS,
  MONEY,
  ROLES,
  SALES,
  STEP,
  SUPPLIES,
  WEEKS,
  type Delivery,
  type Item,
  type Money,
  type Role,
  type Sale,
  type Supply,
  type Week,
} from './content';

/**
 * /services/erp-systems. Works like the other service stories: the page is a small ERP
 * for a warehouse, and one order goes through every part of it.
 */
export const ErpSystemsStory: React.FC<StoryProps> = ({ pillarName, pillarHref, related }) => {
  const reduceMotion = useReducedMotionSetting();
  const contentRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderDone();
  const chapterStep = useChapterStep(contentRef);
  const [playing, setPlaying] = useState(true);

  const [typedName, setTypedName] = useState('');
  const [sale, setSale] = useState<Sale>('quote');
  const [item, setItem] = useState<Item>('phones');
  const [supply, setSupply] = useState<Supply>('compare');
  const [week, setWeek] = useState<Week>('normal');
  const [money, setMoney] = useState<Money>('in');
  const [role, setRole] = useState<Role>('floor');
  const [open, setOpen] = useState<Delivery>('erp');

  // Each step plays through by itself until the visitor picks something in it
  const [taken, setTaken] = useState<number[]>([]);
  const take = (step: number) => setTaken((steps) => [...steps, step]);
  const turns = (step: number) => !reduceMotion && playing && chapterStep === step && !taken.includes(step);
  useTurns(SALES, sale, setSale, turns(STEP.sales), 3600);
  useTurns(ITEMS, item, setItem, turns(STEP.inventory), 2600);
  useTurns(SUPPLIES, supply, setSupply, turns(STEP.procurement), 4200);
  useTurns(WEEKS, week, setWeek, turns(STEP.production), 3400);
  useTurns(MONEY, money, setMoney, turns(STEP.finance), 3800);
  useTurns(ROLES, role, setRole, turns(STEP.team), 3600);
  useTurns(INCLUDED, open, setOpen, turns(STEP.included), 3800);

  const name = typedName.trim();
  // A longer word would be split across two lines
  const fitsTitle = name !== '' && name.split(/\s+/).every((word) => Array.from(word).length <= 9);

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-page">
        <div className={STORY_GRID}>
          <div className={STAGE_SLOT}>
            <ErpStage
              step={chapterStep ?? STEP.sales}
              inHero={chapterStep === null}
              name={name}
              sale={sale}
              item={item}
              supply={supply}
              week={week}
              money={money}
              role={role}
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
              lines={['Every', 'box in', 'place']}
              intro="An ERP runs your sales, stock, buying, making and money in one system, so they always agree. We set it up around the way you work."
              name={typedName}
              onName={setTypedName}
              next={{ href: '#sales', label: 'Follow an order' }}
              ready={ready}
            />

            <Chapter id="sales" step={STEP.sales} title={'Quote it, sell\u00a0it'}>
              <Lead>
                Your quote turns into an order with one yes. Inventory, procurement, production and finance all hear about it in the same second.
              </Lead>
              <Choices
                label="Now there’s"
                options={SALES}
                value={sale}
                onChange={(o) => {
                  setSale(o.id);
                  take(STEP.sales);
                }}
              />
            </Chapter>

            <Chapter id="inventory" step={STEP.inventory} title={'Know what’s in\u00a0stock'}>
              <Lead>
                Every box has a place, and the system knows it. You see what’s there, where to find it and how long it will last.
              </Lead>
              <Choices
                label="Look at the"
                options={ITEMS}
                value={item}
                onChange={(o) => {
                  setItem(o.id);
                  take(STEP.inventory);
                }}
              />
            </Chapter>

            <Chapter id="procurement" step={STEP.procurement} title={'Buy it the smart\u00a0way'}>
              <Lead>
                See who sells it, for how much and how soon. The right person says yes, and what arrives is counted straight into stock.
              </Lead>
              <Choices
                label="Next, you"
                options={SUPPLIES}
                value={supply}
                onChange={(o) => {
                  setSupply(o.id);
                  take(STEP.procurement);
                }}
              />
            </Chapter>

            <Chapter id="production" step={STEP.production} title={'Plan the week'}>
              <Lead>
                Gift sets, packing and van runs, all on one page. Drop in a rush job or a day off, and the week shuffles along.
              </Lead>
              <Choices
                label="This week is"
                options={WEEKS}
                value={week}
                onChange={(o) => {
                  setWeek(o.id);
                  take(STEP.production);
                }}
              />
            </Chapter>

            <Chapter id="finance" step={STEP.finance} title={'See where it\u00a0goes'}>
              <Lead>
                Every sale and every bill is already in the books. You can see who owes you, what you owe and what’s really left.
              </Lead>
              <Choices
                label="Show me"
                options={MONEY}
                value={money}
                onChange={(o) => {
                  setMoney(o.id);
                  take(STEP.finance);
                }}
              />
            </Chapter>

            <Chapter id="team" step={STEP.team} title={'Everyone gets their own\u00a0view'}>
              <Lead>
                The floor needs the next box and the office needs the bills. Each person opens the bit they use, and private things stay private.
              </Lead>
              <Choices
                label="Take a look"
                options={ROLES}
                value={role}
                onChange={(o) => {
                  setRole(o.id);
                  take(STEP.team);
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
              step={STEP.team}
              className="ab-gold [--ab-line:rgb(8_9_8/35%)] [--ab-muted:rgb(8_9_8/80%)]"
              title={fitsTitle ? `Ready to stack up, ${name}?` : 'Ready to stack\u00a0up?'}
            >
              <Lead>Tell us how you keep track of things today, and we&apos;ll come back with next steps.</Lead>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  See our full process
                </Link>
              </div>
            </Chapter>

            <RelatedServices pillarName={pillarName} related={related} step={STEP.team} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
