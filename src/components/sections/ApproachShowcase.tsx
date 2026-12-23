import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface ApproachStep {
  number: string;
  title: string;
  subtitle: string;
  desc: string;
  points: string[];
  /** Unsplash photo base URL (no query); crops and sizes are built here. */
  image: string;
  imageAlt: string;
}

/** Unsplash 4:3 crop at an exact size, focused on the most detailed region. */
const crop = (base: string, w: number) =>
  `${base}?auto=format&fit=crop&crop=entropy&w=${w}&h=${Math.round((w * 3) / 4)}&q=85`;

/**
 * Service-showcase list for the approach stages.
 *
 * A bordered frame of separated rows, each split into three cells: number and
 * title, a photo, then the description and a round arrow button. Hovering a
 * row (or focusing its button) floods it with the inverse colour, grows the
 * photo to fill its cell edge to edge and flips the button. Colours come from
 * the .apex-showcase variables in index.css so both site themes stay correct.
 */
export const ApproachShowcase: React.FC<{ steps: ApproachStep[] }> = ({ steps }) => (
  <div className="apex-showcase border-t border-[var(--sc-line)]">
    <div className="flex flex-col gap-5 border-x border-[var(--sc-line)] pb-5">
      {steps.map((step) => (
        <article
          key={step.number}
          className="group grid grid-cols-1 lg:grid-cols-[36%_28%_1fr] border-y border-[var(--sc-line)] first:border-t-0 text-[var(--sc-fg)] transition-colors duration-300 ease-out hover:bg-[var(--sc-hover-bg)] hover:text-[var(--sc-hover-fg)] focus-within:bg-[var(--sc-hover-bg)] focus-within:text-[var(--sc-hover-fg)]"
        >
          {/* Number + title */}
          <div className="flex flex-col gap-6 px-4 pt-8 pb-6 sm:px-8 lg:flex-row lg:gap-[60px] lg:p-10">
            <span className="text-base leading-6">({step.number})</span>
            <h2 className="text-[30px] leading-9 font-medium tracking-tight">
              {step.title.charAt(0) + step.title.slice(1).toLowerCase()}
            </h2>
          </div>

          {/* Photo: inset at rest, fills the cell on hover */}
          <div className="relative h-[190px] sm:h-[280px] lg:h-auto lg:min-h-[240px] overflow-hidden lg:border-x lg:border-[var(--sc-line)]">
            <div className="absolute inset-0 overflow-hidden transition-[inset] duration-300 ease-out lg:inset-5 lg:group-hover:inset-0 lg:group-focus-within:inset-0">
              <img
                src={crop(step.image, 960)}
                srcSet={[640, 960, 1280, 1600].map((w) => `${crop(step.image, w)} ${w}w`).join(', ')}
                sizes="(min-width: 1024px) 360px, 100vw"
                alt={step.imageAlt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 group-focus-within:scale-105 lg:group-hover:scale-100 lg:group-focus-within:scale-100"
              />
            </div>
          </div>

          {/* Description + arrow button */}
          <div className="flex flex-col items-start gap-6 px-4 pt-6 pb-8 sm:px-8 lg:p-10">
            <p className="max-w-sm text-base leading-6 text-[var(--sc-muted)] transition-colors duration-300 ease-out group-hover:text-[var(--sc-hover-fg)] group-focus-within:text-[var(--sc-hover-fg)]">
              {step.desc}
            </p>
            <Link
              href="/contact"
              aria-label={`Discuss the ${step.title.toLowerCase()} stage with APEX`}
              className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--sc-fg)] text-[var(--sc-bg)] outline-none transition-colors duration-300 ease-out group-hover:bg-[var(--sc-hover-fg)] group-hover:text-[var(--sc-hover-bg)] group-focus-within:bg-[var(--sc-hover-fg)] group-focus-within:text-[var(--sc-hover-bg)] focus-visible:ring-2 focus-visible:ring-[var(--sc-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sc-hover-bg)]"
            >
              <ArrowRight className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  </div>
);
