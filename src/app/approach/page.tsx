import Link from 'next/link';
import { constructMetadata } from '@/lib/seo/metadata';
import { ApproachShowcase } from '@/components/sections/ApproachShowcase';
import { PageHero } from '@/components/layout/PageHero';

export const metadata = constructMetadata({
  title: 'Our Approach',
  description: 'How APEX CREATIVE runs a project in five stages: Discover, Define, Design, Deploy and Optimize.',
  canonicalUrl: '/approach'
});

const STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Understand the business and the market',
    desc: 'We get to know your business, your customers and your competitors. Then we agree on what success looks like, so every later decision has something to be measured against.',
    points: ['Market and competitor review', 'Customer research', 'Goals and success measures'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
    imageAlt: 'Strategist reviewing research notes beside laptops'
  },
  {
    number: '02',
    title: 'DEFINE',
    subtitle: 'Find the strategic opportunity',
    desc: 'We turn what we learned into a clear direction: what you stand for, how you should sound and look, and which channels matter most.',
    points: ['Positioning', 'Voice and visual direction', 'Channel plan'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    imageAlt: 'Team mapping strategy with sticky notes on a wall'
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Create the precise visual direction',
    desc: 'The direction becomes real work: identity, visuals, motion, websites and content. You review as we go, so there are no surprises at the end.',
    points: ['Identity and visuals', 'Website and interface design', 'Motion and content'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
    imageAlt: 'Colour swatches and a tablet with design sketches'
  },
  {
    number: '04',
    title: 'DEPLOY',
    subtitle: 'Bring the idea into the digital world',
    desc: 'We build, test and launch. Websites go live fast and tracked, and your team gets the files and guidelines they need to use the brand well.',
    points: ['Build and testing', 'Analytics setup', 'Brand files and guidelines'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    imageAlt: 'Laptop screen showing production code'
  },
  {
    number: '05',
    title: 'OPTIMIZE',
    subtitle: 'Learn, measure, and continuously improve',
    desc: "Launch isn't the finish line. We watch how people respond, test new ideas and keep improving search, ads and content based on what the numbers show.",
    points: ['Performance reviews', 'Creative testing', 'Search and ads improvements'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    imageAlt: 'Analytics dashboard with performance charts'
  }
];

const COMMITMENTS = [
  {
    title: 'You sign off each stage',
    text: 'Nothing moves forward until you are happy with where it stands, so the work never drifts from what you need.',
  },
  {
    title: 'One team from start to finish',
    text: 'The people who learn your business in Discover are the same people who design, build and improve the work.',
  },
  {
    title: 'The plan can change',
    text: 'Stages flex to fit the project. A small launch might move through all five in weeks; a full rebrand takes longer.',
  },
];

export default function ApproachPage() {
  return (
    <div className="apex-page">
      <PageHero
        lines={['Clear steps.', 'No surprises.']}
        intro="Every project moves through the same five stages, from understanding your business to improving what we launched. You always know where things stand and what happens next."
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

      {/* The five stages */}
      <section className="ab-paper py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
              Five stages, one direction
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
              Each stage builds on the last. Hover a stage to see it, or use the arrow to talk to us about it.
            </p>
          </div>
          <ApproachShowcase steps={STEPS} />
        </div>
      </section>

      {/* Commitments */}
      <section className="ab-inverse py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="max-w-3xl font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
            What you can count on
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-[var(--ab-line)] lg:grid-cols-3">
            {COMMITMENTS.map((c) => (
              <div key={c.title} className="bg-[var(--ab-bg)] p-8 sm:p-10">
                <h3 className="font-heading text-2xl font-black tracking-tight sm:text-3xl">{c.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--ab-muted)]">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="ab-gold py-24 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
            Every project starts with a conversation
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-sm text-lg leading-relaxed">
              Tell us where you are and where you want to be. We&apos;ll suggest how the five stages fit your project.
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
