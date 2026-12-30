import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA, SERVICE_PILLARS, getServiceBySlug } from '@/lib/services/data';
import { constructMetadata } from '@/lib/seo/metadata';
import { ServiceDetailHero, ServiceProcess } from '@/components/services/ServicesSections';
import { BrandingStory } from '@/components/services/branding/BrandingStory';
import { ContentMarketingStory } from '@/components/services/content-marketing/ContentMarketingStory';
import { CreativeStrategyStory } from '@/components/services/creative-strategy/CreativeStrategyStory';
import { EcommerceStory } from '@/components/services/ecommerce/EcommerceStory';
import { ErpSystemsStory } from '@/components/services/erp-systems/ErpSystemsStory';
import { GraphicDesignStory } from '@/components/services/graphic-design/GraphicDesignStory';
import { LandingPagesStory } from '@/components/services/landing-pages/LandingPagesStory';
import { MotionGraphicsStory } from '@/components/services/motion-graphics/MotionGraphicsStory';
import { PerformanceMarketingStory } from '@/components/services/performance-marketing/PerformanceMarketingStory';
import { ProductPhotographyStory } from '@/components/services/product-photography/ProductPhotographyStory';
import { SeoStory } from '@/components/services/seo/SeoStory';
import { SocialMediaStory } from '@/components/services/social-media-marketing/SocialMediaStory';
import { VideoEditingStory } from '@/components/services/video-editing/VideoEditingStory';
import { WebsiteDesignStory } from '@/components/services/website-design/WebsiteDesignStory';
import type { StoryProps } from '@/components/services/story/StoryParts';

const STORIES: Record<string, React.ComponentType<StoryProps> | undefined> = {
  branding: BrandingStory,
  'content-marketing': ContentMarketingStory,
  'creative-strategy': CreativeStrategyStory,
  ecommerce: EcommerceStory,
  'erp-systems': ErpSystemsStory,
  'graphic-design': GraphicDesignStory,
  'landing-pages': LandingPagesStory,
  'motion-graphics': MotionGraphicsStory,
  'performance-marketing': PerformanceMarketingStory,
  'product-photography': ProductPhotographyStory,
  seo: SeoStory,
  'social-media-marketing': SocialMediaStory,
  'video-editing': VideoEditingStory,
  'website-design': WebsiteDesignStory,
};

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);

  if (!service) {
    return constructMetadata({ title: 'Service Not Found' });
  }

  return constructMetadata({
    title: service.title,
    description: service.shortDescription,
    canonicalUrl: `/services/${service.slug}`,
  });
}

const shortTitle = (title: string) => title.replace(/\s*\(.*\)$/, '');

/** Lowercase for use mid-sentence, keeping acronyms like SEO, ERP. */
const inSentence = (title: string) =>
  shortTitle(title)
    .split(' ')
    .map((w) => (w.length > 1 && /^[A-Z0-9&]+$/.test(w) ? w : w.toLowerCase()))
    .join(' ');

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const pillar = SERVICE_PILLARS.find((p) => p.id === service.category) ?? SERVICE_PILLARS[0];
  const related = SERVICES_DATA.filter((s) => s.category === service.category && s.slug !== service.slug);

  // These services have their own interactive page.
  const Story = STORIES[service.slug];
  if (Story) {
    return (
      <Story
        pillarName={pillar.name}
        pillarHref={`/services#${pillar.id.toLowerCase()}`}
        related={related.map((s) => ({ slug: s.slug, title: shortTitle(s.title), description: s.shortDescription }))}
      />
    );
  }

  const otherPillars = SERVICE_PILLARS.filter((p) => p.id !== service.category);

  // Browse order follows the Services page: by service, then as listed.
  const ordered = SERVICE_PILLARS.flatMap((p) => SERVICES_DATA.filter((s) => s.category === p.id));
  const next = ordered[(ordered.findIndex((s) => s.slug === service.slug) + 1) % ordered.length];


  return (
    <div className="apex-page">
      <ServiceDetailHero title={shortTitle(service.title)} statement={service.heroStatement} pillar={pillar} />

      {/* Why it matters + how scoping works (no fixed package) */}
      <section className="ab-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-sm font-semibold text-[var(--ab-muted)]">Why it matters</h2>
            <p className="mt-4 font-heading text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.04] tracking-[-0.035em]">
              {service.whyItMatters}
            </p>
          </div>
          <div className="border-t-2 border-[var(--ab-fg)] pt-6 lg:pb-2">
            <p className="text-lg leading-relaxed">{service.shortDescription}</p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ab-muted)]">
              There&apos;s no fixed package. We shape the work around your goals, timeline and budget, and it can
              grow as you do.
            </p>
            <Link href="/contact" className="ab-btn ab-btn-ghost mt-8">
              Tell us what you need
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="ab-inverse scroll-mt-16 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              How we run it
            </h2>
            <Link
              href="/approach"
              className="-my-2.5 w-fit py-2.5 text-base font-semibold underline decoration-[var(--ab-gold)] decoration-2 underline-offset-4 hover:text-[var(--ab-hi)]"
            >
              See our full process
            </Link>
          </div>
          <ServiceProcess steps={service.process} />
        </div>
      </section>

      {/* More in this service */}
      {related.length > 0 && (
        <section className="ab-paper py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="border-b-2 border-[var(--ab-fg)] pb-5 font-heading text-[clamp(1.75rem,3.4vw,2.75rem)] font-black uppercase leading-[0.95] tracking-[-0.035em]">
              Also in {pillar.name}
            </h2>
            <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
              {related.map((rel) => (
                <li key={rel.slug} className="border-b border-[var(--ab-line)]">
                  <Link
                    href={`/services/${rel.slug}`}
                    className="group relative flex h-full items-start justify-between gap-4 py-6 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                  >
                    <span
                      aria-hidden
                      className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[var(--ab-gold)] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:w-full"
                    />
                    <span className="min-w-0">
                      <span className="block font-heading text-xl font-black tracking-tight sm:text-2xl">
                        {shortTitle(rel.title)}
                      </span>
                      <span className="mt-2 block text-base leading-relaxed text-[var(--ab-muted)]">
                        {rel.shortDescription}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 size-5 shrink-0 opacity-30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 sm:size-6"
                      strokeWidth={2.25}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* The other three services */}
      <section className="ab-inverse py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              Works well with
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
              The same team runs all four services, so adding one later doesn&apos;t mean briefing someone new.
            </p>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-[var(--ab-line)] md:grid-cols-3">
            {otherPillars.map((p) => (
              <li key={p.id} className="bg-[var(--ab-bg)]">
                <Link
                  href={`/services#${p.id.toLowerCase()}`}
                  className="group flex h-full flex-col justify-between gap-10 p-8 outline-none transition-colors hover:bg-[var(--ab-fg)] hover:text-[var(--ab-bg)] focus-visible:bg-[var(--ab-fg)] focus-visible:text-[var(--ab-bg)] sm:p-10"
                >
                  <span>
                    <span className="block font-heading text-2xl font-black tracking-tight sm:text-3xl">{p.name}</span>
                    <span className="mt-3 block text-base leading-relaxed text-[var(--ab-muted)] transition-colors group-hover:text-[var(--ab-bg)] group-focus-visible:text-[var(--ab-bg)]">
                      {p.summary}
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-7 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.25} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next service */}
      <section className="ab-paper">
        <Link
          href={`/services/${next.slug}`}
          className="group block border-t border-[var(--ab-line)] outline-none focus-visible:bg-[var(--ab-fg)] focus-visible:text-[var(--ab-bg)]"
        >
          <span className="mx-auto flex max-w-7xl items-end justify-between gap-8 px-5 py-16 sm:px-8 sm:py-24">
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[var(--ab-muted)]">Next up</span>
              <span className="mt-3 block font-heading text-[clamp(2.5rem,7vw,6.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-4">
                {shortTitle(next.title)}
              </span>
            </span>
            <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-[var(--ab-fg)] transition-colors duration-500 group-hover:border-[var(--ab-gold)] group-hover:bg-[var(--ab-gold)] group-hover:text-[#080908] sm:size-24">
              <ArrowUpRight aria-hidden className="size-7 rotate-45 sm:size-10" strokeWidth={2.25} />
            </span>
          </span>
        </Link>
      </section>

      {/* Call to action */}
      <section className="ab-gold py-24 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
            Have a project in mind?
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-sm text-lg leading-relaxed">
              Tell us what you need from {inSentence(service.title)} and we&apos;ll come back with next
              steps.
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
