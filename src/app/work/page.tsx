import Link from 'next/link';
import { CONCEPT_PROJECTS } from '@/lib/work/data';
import { constructMetadata } from '@/lib/seo/metadata';
import { PageHero } from '@/components/layout/PageHero';
import { crop } from '@/lib/insights/format';

export const metadata = constructMetadata({
  title: 'Work',
  description:
    'Self-initiated concepts from APEX Creative: brand identity, digital experience and creative direction explorations, each clearly labelled as a concept.',
  canonicalUrl: '/work',
});

export default function WorkPage() {
  return (
    <div className="apex-page">
      <PageHero
        lines={['Studio', 'concepts.']}
        intro="We're a new studio, so instead of client logos we're sharing self-initiated concepts: the thinking and craft we bring to real briefs. Every project on this page is a concept, not client work."
        actions={
          <>
            <Link href="/contact" className="ab-btn ab-btn-gold">
              Start a project
            </Link>
            <Link href="/services" className="ab-btn ab-btn-ghost">
              See services
            </Link>
          </>
        }
      />

      <section className="ab-paper py-24 sm:py-32">
        <ul className="mx-auto flex max-w-7xl flex-col gap-24 px-5 sm:gap-32 sm:px-8">
          {CONCEPT_PROJECTS.map((project, i) => (
            <li
              key={project.id}
              className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-[var(--ab-line)] ${i % 2 ? 'lg:order-last' : ''}`}>
                <img
                  src={crop(project.image, 1200, 900)}
                  srcSet={`${crop(project.image, 800, 600)} 800w, ${crop(project.image, 1200, 900)} 1200w, ${crop(project.image, 1600, 1200)} 1600w`}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt=""
                  loading={i === 0 ? undefined : 'lazy'}
                  className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div>
                <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--ab-muted)]">
                  <span className="font-semibold text-[var(--ab-fg)]">{project.category}</span>
                  <span>Concept</span>
                </p>
                <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
                  {project.title}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ab-muted)]">{project.overview}</p>

                <h3 className="mt-10 font-heading text-lg font-black">What we made</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.deliverables.map((d) => (
                    <li
                      key={d}
                      className="inline-flex min-h-9 items-center rounded-full border border-[var(--ab-line)] px-4 text-sm font-semibold"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Call to action */}
      <section className="ab-gold py-24 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
            Be one of our first clients
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-sm text-lg leading-relaxed">
              Bring us a real brief and get the same attention you see here, from one senior team.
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
