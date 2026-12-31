import Link from 'next/link';
import { constructMetadata } from '@/lib/seo/metadata';
import { SERVICES_DATA, SERVICE_PILLARS as PILLARS } from '@/lib/services/data';
import { AboutHero, AboutNumbers, AboutPrinciples, AboutStory } from '@/components/about/AboutSections';

export const metadata = constructMetadata({
  title: 'About',
  description:
    'APEX CREATIVE is a design and digital marketing agency founded in 2026: brand strategy, creative craft, websites and growth marketing under one senior team.',
  canonicalUrl: '/about',
});


export default function AboutPage() {
  const services = PILLARS.map((p) => ({ href: `/services#${p.id.toLowerCase()}`, title: p.name }));

  return (
    <div className="apex-page">
      <AboutHero services={services} />

      <AboutStory />

      <AboutNumbers />

      <AboutPrinciples />

      {/* The four core services and what each includes */}
      <section className="ab-paper py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              Four services, one team
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
              Take one or combine them. The same team runs all four, so nothing gets lost between a strategy deck and what ships.
            </p>
          </div>

          <div className="mt-14 border-t-2 border-[var(--ab-fg)]">
            {PILLARS.map((pillar) => {
              const items = SERVICES_DATA.filter((s) => s.category === pillar.id);
              return (
                <div
                  key={pillar.id}
                  className="grid gap-6 border-b border-[var(--ab-line)] py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
                >
                  <div>
                    <h3 className="font-heading text-2xl font-black tracking-tight sm:text-3xl">{pillar.name}</h3>
                    <p className="mt-3 max-w-sm text-base leading-relaxed text-[var(--ab-muted)]">{pillar.summary}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-x-6 gap-y-3">
                    {items.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="-my-2 inline-block py-2 text-lg font-medium underline decoration-[var(--ab-line)] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[var(--ab-gold)] focus-visible:decoration-[var(--ab-gold)] focus-visible:outline-none"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="ab-gold py-24 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
            Have something you want to build?
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-sm text-lg leading-relaxed">
              Tell us what you&apos;re working on and we&apos;ll get back to you with next steps.
            </p>
            <Link href="/contact" className="ab-btn ab-btn-ink">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
