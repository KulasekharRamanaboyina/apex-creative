import Link from 'next/link';
import { LandingHero } from '@/components/sections/LandingHero';
import { BrandGradientDivider } from '@/components/brand/BrandGradientDivider';
import { HomeServices } from '@/components/home/HomeSections';
import { ServiceProcess } from '@/components/services/ServicesSections';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata = constructMetadata({
  description: 'APEX CREATIVE is a new creative design and digital marketing agency combining strategy, craft, design, and digital growth.',
  canonicalUrl: '/',
});

/** The five stages from the Approach page, in short. */
const STAGES = [
  { step: '01', name: 'Discover', desc: 'Understand the business, the audience and the gap in the market.' },
  { step: '02', name: 'Define', desc: 'Turn research into a clear strategy and creative direction.' },
  { step: '03', name: 'Design', desc: 'Create the identity, content and product to that direction.' },
  { step: '04', name: 'Deploy', desc: 'Launch it across your site and channels, with tracking in place.' },
  { step: '05', name: 'Optimize', desc: 'Measure what works and keep improving it.' },
];

const REASONS = [
  {
    title: 'No legacy thinking',
    text: 'We started fresh, so every decision is made for how people find and judge brands today, not how agencies used to work.',
  },
  {
    title: 'Senior people on every project',
    text: 'You work directly with the strategists, designers and developers doing the work. No junior hand-offs.',
  },
  {
    title: 'Design and growth together',
    text: 'Brand, website and marketing are planned as one, so what looks good is also built to perform.',
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#f5f3ef] text-[#080908]">

      {/* Hero (unchanged) */}
      <LandingHero />

      <BrandGradientDivider height="h-[2px]" animated={true} />

      <div className="apex-page">
        {/* Positioning */}
        <section className="ab-inverse py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h2 className="font-heading text-[clamp(2.25rem,4.6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              A new agency built to think differently
            </h2>
            <div>
              <p className="text-lg leading-relaxed text-[var(--ab-muted)] sm:text-xl">
                No legacy habits, no layers of account managers. Brand strategy, creative, websites and growth
                marketing, handled by one senior team under one roof.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="ab-btn ab-btn-gold">
                  Our story
                </Link>
                <Link href="/approach" className="ab-btn ab-btn-ghost">
                  How we work
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="ab-paper py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
                What we do
              </h2>
              <Link
                href="/services"
                className="-my-2.5 w-fit py-2.5 text-base font-semibold underline decoration-[var(--ab-gold)] decoration-2 underline-offset-4 hover:text-[var(--ab-hi)]"
              >
                Explore our services
              </Link>
            </div>
            <HomeServices />
          </div>
        </section>

        {/* Process */}
        <section className="ab-inverse py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
                How we work
              </h2>
              <Link
                href="/approach"
                className="-my-2.5 w-fit py-2.5 text-base font-semibold underline decoration-[var(--ab-gold)] decoration-2 underline-offset-4 hover:text-[var(--ab-hi)]"
              >
                See the full approach
              </Link>
            </div>
            <ServiceProcess steps={STAGES} cols="md:grid-cols-5" />
          </div>
        </section>

        {/* Why work with us */}
        <section className="ab-paper py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              Why work with us
            </h2>
            <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
              {REASONS.map((r) => (
                <li key={r.title} className="border-t-2 border-[var(--ab-fg)] pt-6">
                  <h3 className="font-heading text-2xl font-black tracking-tight sm:text-3xl">{r.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-[var(--ab-muted)]">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Call to action */}
        <section className="ab-gold py-24 sm:py-28">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
              Ready to build something worth remembering?
            </h2>
            <div className="flex flex-col items-start gap-5">
              <p className="max-w-sm text-lg leading-relaxed">
                Tell us what you&apos;re working on and we&apos;ll get back to you with next steps.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="ab-btn ab-btn-ink">
                  Start a project
                </Link>
                <Link href="/services" className="ab-btn ab-btn-ghost !border-[#080908]/30 hover:!border-[#080908]">
                  See services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
