import React from 'react';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';

export interface LegalSection {
  title: string;
  body: string;
}

/** Shared layout for the Privacy and Terms pages in the .apex-page style. */
export const LegalPage: React.FC<{
  lines: string[];
  effective: string;
  intro: string;
  sections: LegalSection[];
}> = ({ lines, effective, intro, sections }) => (
  <div className="apex-page">
    <PageHero lines={lines} intro={<p>Effective {effective}</p>} />

    <section className="ab-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="max-w-3xl text-xl leading-relaxed sm:text-2xl">{intro}</p>

        <ol className="mt-16 border-t border-[var(--ab-line)]">
          {sections.map((s, i) => (
            <li
              key={s.title}
              className="grid gap-4 border-b border-[var(--ab-line)] py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
            >
              <h2 className="flex gap-4 font-heading text-2xl font-black tracking-tight sm:text-3xl">
                <span className="text-[var(--ab-muted)]">{i + 1}.</span>
                <span>{s.title}</span>
              </h2>
              <p className="max-w-[65ch] text-lg leading-relaxed text-[var(--ab-muted)]">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-base text-[var(--ab-muted)]">
          Questions about this page?{' '}
          <Link href="/contact" className="font-semibold text-[var(--ab-fg)] underline underline-offset-4 hover:text-[var(--ab-hi)]">
            Get in touch
          </Link>
          .
        </p>
      </div>
    </section>
  </div>
);
