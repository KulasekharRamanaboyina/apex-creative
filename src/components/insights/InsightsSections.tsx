'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, MotionConfig, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Post } from '@/lib/sanity/posts';
import { crop, formatDate } from '@/lib/insights/format';

const EASE = [0.76, 0, 0.24, 1] as const;

export const Insights: React.FC<{ posts: Post[] }> = ({ posts }) => {
  const categories = useMemo(() => ['All', ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [category, setCategory] = useState('All');

  const showAll = category === 'All';
  const filtered = showAll ? posts : posts.filter((p) => p.category === category);
  const featured = showAll ? posts[0] : undefined;
  const list = showAll ? posts.slice(1) : filtered;

  return (
    <MotionConfig reducedMotion="user">
      <InsightsHero categories={categories} active={category} onSelect={setCategory} />
      {featured && <FeaturedPost post={featured} />}
      <PostList
        key={category}
        title={showAll ? 'More articles' : category}
        posts={list}
        flush={!featured}
      />
    </MotionConfig>
  );
};

/* ------------------------------------------------------------------ */
/* Hero: masked line reveal + topic filter                              */
/* ------------------------------------------------------------------ */

const InsightsHero: React.FC<{ categories: string[]; active: string; onSelect: (c: string) => void }> = ({
  categories,
  active,
  onSelect,
}) => {
  const lines = ['Notes from', 'the studio.'];

  return (
    <section className="ab-paper relative overflow-hidden border-b border-[var(--ab-line)] pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <h1 className="font-heading font-black uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(3rem,8.6vw,8.25rem)]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: EASE, delay: 0.25 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-10 max-w-2xl text-lg leading-relaxed text-[var(--ab-muted)] sm:mt-12 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
        >
          Articles on brand, design, marketing, search and building for the web, written by the people doing the
          work.
        </motion.p>
      </div>

      <motion.div
        className="mt-16 border-t border-[var(--ab-line)] sm:mt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <div className="mx-auto max-w-7xl overflow-x-auto px-5 sm:px-8 [scrollbar-width:none]">
          <ul className="flex w-max gap-2 py-5" aria-label="Filter articles by topic">
            {categories.map((c) => {
              const isActive = c === active;
              return (
                <li key={c}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelect(c)}
                    className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-gold)] ${
                      isActive
                        ? 'border-[var(--ab-fg)] bg-[var(--ab-fg)] text-[var(--ab-bg)]'
                        : 'border-[var(--ab-line)] hover:border-[var(--ab-fg)]'
                    }`}
                  >
                    {c}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Featured: the latest article, large                                  */
/* ------------------------------------------------------------------ */

const FeaturedPost: React.FC<{ post: Post }> = ({ post }) => (
  <section className="ab-paper pt-20 sm:pt-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Link
        href={`/insights/${post.slug}`}
        className="group grid gap-8 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-8 focus-visible:ring-offset-[var(--ab-bg)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--ab-line)]">
          <img
            src={crop(post.image, 1280, 960)}
            srcSet={[640, 960, 1280, 1600].map((w) => `${crop(post.image, w, Math.round(w * 0.75))} ${w}w`).join(', ')}
            sizes="(min-width: 1024px) 58vw, 100vw"
            alt=""
            className="size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>

        <div className="lg:pb-2">
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--ab-muted)]">
            <span className="font-semibold text-[var(--ab-fg)]">Latest</span>
            <span>{post.category}</span>
            <span>{formatDate(post.publishedAt)}</span>
          </p>
          <h2 className="mt-5 font-heading text-[clamp(1.875rem,2.7vw,2.5rem)] font-black leading-[1.05] tracking-[-0.03em]">
            {post.title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--ab-muted)]">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span className="ab-btn ab-btn-gold">Read article</span>
            <span className="text-sm text-[var(--ab-muted)]">
              {post.author.name}, {post.readTime}
            </span>
          </div>
        </div>
      </Link>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* List: editorial rows; on desktop the photo follows the cursor        */
/* ------------------------------------------------------------------ */

const PostList: React.FC<{ title: string; posts: Post[]; flush: boolean }> = ({ title, posts, flush }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const active = posts.find((p) => p.slug === hovered);

  if (posts.length === 0) return null;

  return (
    <section className={`ab-paper pb-24 sm:pb-32 ${flush ? 'pt-20 sm:pt-28' : 'pt-24 sm:pt-32'}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="border-b-2 border-[var(--ab-fg)] pb-5 font-heading text-[clamp(1.75rem,3.4vw,2.75rem)] font-black uppercase leading-[0.95] tracking-[-0.035em]">
          {title}
        </h2>

        <ul
          onMouseMove={(e) => {
            x.set(e.clientX);
            y.set(e.clientY);
          }}
          onMouseLeave={() => setHovered(null)}
        >
          {posts.map((post, i) => (
            <motion.li
              key={post.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: i * 0.05 }}
            >
              <Link
                href={`/insights/${post.slug}`}
                onMouseEnter={() => setHovered(post.slug)}
                onFocus={() => setHovered(null)}
                className="group relative grid gap-5 border-b border-[var(--ab-line)] py-8 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)] lg:grid-cols-[11rem_minmax(0,1fr)_auto] lg:items-baseline lg:gap-10 lg:py-10"
              >
                <span
                  aria-hidden
                  className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[var(--ab-gold)] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:w-full"
                />

                {/* Photo on touch and small screens */}
                <span className="relative block aspect-[16/10] overflow-hidden bg-[var(--ab-line)] lg:hidden">
                  <img
                    src={crop(post.image, 960, 600)}
                    srcSet={`${crop(post.image, 640, 400)} 640w, ${crop(post.image, 960, 600)} 960w`}
                    sizes="100vw"
                    alt=""
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </span>

                <span className="flex gap-4 text-sm text-[var(--ab-muted)] lg:flex-col lg:gap-1">
                  <span className="font-semibold text-[var(--ab-fg)]">{post.category}</span>
                  <span>{formatDate(post.publishedAt)}</span>
                </span>

                <span className="min-w-0">
                  <span className="block font-heading text-2xl font-black leading-[1.08] tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] sm:text-3xl lg:text-[2.125rem] lg:group-hover:translate-x-3">
                    {post.title}
                  </span>
                  <span className="mt-3 block max-w-2xl text-base leading-relaxed text-[var(--ab-muted)]">
                    {post.excerpt}
                  </span>
                </span>

                <span className="flex items-center gap-3 text-sm text-[var(--ab-muted)] lg:self-start lg:pt-2">
                  {post.readTime}
                  <ArrowUpRight
                    aria-hidden
                    className="size-6 text-[var(--ab-fg)] opacity-30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    strokeWidth={2.25}
                  />
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Cursor-following preview (desktop, pointer only) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:pointer-fine:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {active && (
            <motion.div
              key={active.slug}
              className="absolute left-6 top-6 h-[9.5rem] w-[15rem] overflow-hidden shadow-[0_24px_60px_-20px_rgba(8,9,8,0.45)]"
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={crop(active.image, 576, 368)} alt="" className="size-full object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Call to action                                                       */
/* ------------------------------------------------------------------ */

export const InsightsCta: React.FC = () => (
  <section className="ab-gold py-24 sm:py-28">
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
      <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]">
        Want this thinking on your brand?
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
);
