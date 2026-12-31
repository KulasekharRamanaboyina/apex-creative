import Link from 'next/link';
import { SERVICES_DATA, SERVICE_PILLARS } from '@/lib/services/data';
import { constructMetadata } from '@/lib/seo/metadata';
import { ServicesHero, ServicesList } from '@/components/services/ServicesSections';

export const metadata = constructMetadata({
  title: 'Services',
  description:
    'Explore APEX CREATIVE services across brand strategy, creative craft, websites and growth marketing, all delivered by one senior team.',
  canonicalUrl: '/services',
});

/** Starting points that pair services for common goals. */
const COMBINATIONS: { goal: string; note: string; ids: (typeof SERVICE_PILLARS)[number]['id'][] }[] = [
  {
    goal: 'Launching a new brand',
    note: 'Position it, give it an identity, put it online and in front of the right people.',
    ids: ['BRAND', 'DIGITAL', 'GROWTH'],
  },
  {
    goal: 'Selling online',
    note: 'A storefront that converts, products that look right, and channels that bring buyers back.',
    ids: ['DIGITAL', 'CREATIVE', 'GROWTH'],
  },
  {
    goal: 'Growing an existing brand',
    note: 'Get found, earn attention with content, and measure what turns into leads.',
    ids: ['CREATIVE', 'GROWTH'],
  },
];

export default function ServicesOverviewPage() {
  const byId = new Map(SERVICE_PILLARS.map((p) => [p.id, p]));

  return (
    <div className="apex-page">
      <ServicesHero pillars={SERVICE_PILLARS} />

      <ServicesList pillars={SERVICE_PILLARS} services={SERVICES_DATA} />

      {/* Common combinations */}
      <section className="ab-inverse py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              Most projects use more than one service
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
              A few common starting points. Every brief is different, so treat these as a place to begin the
              conversation.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-[var(--ab-line)] lg:grid-cols-3">
            {COMBINATIONS.map((c) => (
              <div key={c.goal} className="flex flex-col gap-6 bg-[var(--ab-bg)] p-8 sm:p-10">
                <div>
                  <h3 className="font-heading text-2xl font-black tracking-tight sm:text-3xl">{c.goal}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ab-muted)]">{c.note}</p>
                </div>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {c.ids.map((id) => {
                    const p = byId.get(id);
                    if (!p) return null;
                    return (
                      <li key={id}>
                        <a
                          href={`#${id.toLowerCase()}`}
                          className="inline-flex min-h-10 items-center rounded-full border border-[var(--ab-line)] px-4 text-sm font-semibold transition-colors hover:border-[var(--ab-gold)] hover:text-[var(--ab-hi)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-gold)]"
                        >
                          {p.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="ab-gold py-24 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
            Not sure which services you need?
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-sm text-lg leading-relaxed">
              Tell us what you&apos;re trying to achieve and we&apos;ll recommend where to start.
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
