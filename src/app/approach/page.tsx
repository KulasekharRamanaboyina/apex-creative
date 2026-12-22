import Link from 'next/link';
import { constructMetadata } from '@/lib/seo/metadata';
import { ApproachShowcase } from '@/components/sections/ApproachShowcase';

export const metadata = constructMetadata({
  title: 'The APEX Approach — Our 5-Stage Methodology',
  description: 'Explore the 5-stage APEX engineered methodology: Discover, Define, Design, Deploy, and Optimize.'
});

const STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Understand the business & market gap',
    desc: 'We begin by conducting a comprehensive audit of your market landscape, audience signals, competitor visual gaps, and business objectives. We extract core invariants that will define the visual and strategic trajectory.',
    points: ['Market Landscape Audit', 'Competitor Visual Gap Analysis', 'Audience Intent Mapping', 'Brand Positioning Blueprint'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
    imageAlt: 'Strategist reviewing research notes beside laptops'
  },
  {
    number: '02',
    title: 'DEFINE',
    subtitle: 'Find the strategic opportunity',
    desc: 'We translate raw research into an unshakeable strategic direction. Defining your core narrative pillars, primary typography hierarchy, color science parameters, and digital channel focus.',
    points: ['Core Value Proposition', 'Signature Color Science Mapping', 'Typography Hierarchy System', 'Channel Distribution Strategy'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    imageAlt: 'Team mapping strategy with sticky notes on a wall'
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Create the precise visual direction',
    desc: 'This is where strategy becomes tangible. We engineer primary logo lockups, 3D motion assets, responsive UI components, and editorial content graphics with disciplined clear-space governance.',
    points: ['Primary & Secondary Logo Architecture', 'UI/UX Component Tokens', '3D Motion & Video Ident Renders', 'Clear-Space Protocol Enforcements'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
    imageAlt: 'Colour swatches and a tablet with design sketches'
  },
  {
    number: '04',
    title: 'DEPLOY',
    subtitle: 'Bring the idea into the digital world',
    desc: 'We build high-performance web flagships using Next.js App Router, deploy centralized brand governance portals, and configure technical analytics tags for launch readiness.',
    points: ['Production Next.js & React Build', 'Brand Asset Directory Deployment', 'GA4 & Technical Tag Infrastructure', 'Sub-Second Page Load Tuning'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    imageAlt: 'Laptop screen showing production code'
  },
  {
    number: '05',
    title: 'OPTIMIZE',
    subtitle: 'Learn, measure, and continuously improve',
    desc: 'Deployment is not the finish line. We monitor audience interaction signals, test ad creative variants, and optimize search performance to ensure sustained digital growth.',
    points: ['Conversion Rate Creative Optimization', 'Organic SEO Keyword Expansion', 'Continuous Creative Testing', 'Executive Impact Analytics'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    imageAlt: 'Analytics dashboard with performance charts'
  }
];

export default function ApproachPage() {
  return (
    <div className="bg-[#f5f3ef] text-[#080908] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#ffc900] block mb-3">
            METHODOLOGY
          </span>
          <h1 className="text-4xl sm:text-6xl font-heading font-black tracking-tight uppercase leading-[0.95] mb-6">
            THE APEX <span className="apex-gradient-text">APPROACH</span>
          </h1>
          <p className="text-lg text-[#080908]/75 font-sans leading-relaxed">
            A 5-stage engineered framework designed to eliminate guesswork, enforce visual discipline, and deliver measurable growth.
          </p>
        </div>

        {/* 5 Stages Vertical Sequence */}
        <div className="apex-band mb-24">
          <ApproachShowcase steps={STEPS} />
        </div>

        {/* CTA */}
        <div className="text-center bg-[#080908] text-[#f5f3ef] p-12 rounded-3xl space-y-6">
          <h3 className="text-3xl font-heading font-black">READY TO APPLY THE APEX METHODOLOGY?</h3>
          <p className="text-sm text-[#f5f3ef]/70 max-w-xl mx-auto">
            Let's discuss how our 5-stage framework can transform your brand's digital presence.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full apex-gradient-bg text-[#f5f3ef] font-heading font-bold text-xs uppercase tracking-wider hover:scale-105 transition-transform"
          >
            <span>Initiate Project Brief</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
