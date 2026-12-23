'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_PILLARS, SERVICES_DATA } from '@/lib/services/data';

/* ------------------------------------------------------------------ */
/* Services: four large rows; the one you point at opens                */
/* ------------------------------------------------------------------ */

export const HomeServices: React.FC = () => {
  const [active, setActive] = useState<string>(SERVICE_PILLARS[0].id);

  return (
    <ul className="mt-14 border-t-2 border-[var(--ab-fg)]">
      {SERVICE_PILLARS.map((pillar) => {
        const isActive = pillar.id === active;
        const items = SERVICES_DATA.filter((s) => s.category === pillar.id);
        return (
          <li
            key={pillar.id}
            onMouseEnter={() => setActive(pillar.id)}
            onFocusCapture={() => setActive(pillar.id)}
            className="relative border-b border-[var(--ab-line)]"
          >
            <span
              aria-hidden
              className={`absolute bottom-[-1px] left-0 h-[2px] bg-[var(--ab-gold)] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isActive ? 'lg:w-full' : 'w-0'}`}
            />
            <Link
              href={`/services#${pillar.id.toLowerCase()}`}
              className="group flex items-center justify-between gap-6 py-7 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)] sm:py-9"
            >
              <span
                className={`font-heading text-[clamp(2rem,5.4vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                  isActive ? 'lg:translate-x-4' : 'lg:opacity-40'
                }`}
              >
                {pillar.name}
              </span>
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-full border-2 transition-all duration-500 sm:size-16 ${
                  isActive
                    ? 'border-[var(--ab-gold)] bg-[var(--ab-gold)] text-[#080908]'
                    : 'border-[var(--ab-line)] lg:opacity-40'
                }`}
              >
                <ArrowUpRight aria-hidden className="size-6 sm:size-7" strokeWidth={2.25} />
              </span>
            </Link>

            {/* Detail: always open on small screens, opens on hover/focus from lg */}
            <div
              className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isActive ? 'grid-rows-[1fr]' : 'grid-rows-[1fr] lg:grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-6 pb-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pl-4">
                  <p className="max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">{pillar.intro}</p>
                  <ul className="flex flex-wrap content-start gap-2">
                    {items.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="inline-flex min-h-10 items-center rounded-full border border-[var(--ab-line)] px-4 text-sm font-semibold transition-colors hover:border-[var(--ab-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-gold)]"
                        >
                          {s.title.replace(/\s*\(.*\)$/, '')}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
