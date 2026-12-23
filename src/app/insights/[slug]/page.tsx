import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INITIAL_POSTS, getPostBySlug } from '@/lib/sanity/posts';
import { ArrowUpRight } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { PageHero } from '@/components/layout/PageHero';
import { InsightsCta } from '@/components/insights/InsightsSections';
import { crop, formatDate } from '@/lib/insights/format';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INITIAL_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return constructMetadata({ title: 'Article Not Found' });
  }

  return constructMetadata({
    title: post.title,
    description: post.excerpt,
    image: post.image,
    canonicalUrl: `/insights/${post.slug}`
  });
}

/** Bold and inline-code markdown inside a paragraph. */
function renderInline(text: string) {
  return text.split(/(\*\*.*?\*\*|`.*?`)/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-[var(--ab-fg)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded-md border border-[var(--ab-line)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--ab-fg)]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Related articles (same category or recent)
  const relatedPosts = INITIAL_POSTS.filter(p => p.slug !== post.slug).slice(0, 2);

  // Schema.org Article Structured Data
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role
    },
    publisher: {
      '@type': 'Organization',
      name: 'APEX CREATIVE',
      logo: {
        '@type': 'ImageObject',
        url: 'https://apexcreative.online/brand/logo/apex-logo-primary.png'
      }
    }
  };

  const blocks = post.content
    .split('\n\n')
    .map((b) => b.trim())
    .filter(Boolean);
  // The content opens with its own "# Title", which repeats the page headline.
  if (blocks[0]?.startsWith('# ')) blocks.shift();

  const avatar = (size: string) => (
    <span className={`flex ${size} shrink-0 items-center justify-center rounded-full p-1.5`} style={{ background: '#080908' }}>
      <img src={post.author.avatar} alt="" className="size-full object-contain" />
    </span>
  );

  return (
    <div className="apex-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />

      <PageHero
        compact
        lines={[post.title]}
        intro={<p>{post.excerpt}</p>}
        breadcrumb={
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--ab-muted)]">
              <li>
                <Link href="/insights" className="-my-3 inline-block py-3 underline-offset-4 hover:text-[var(--ab-fg)] hover:underline">
                  Insights
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-semibold text-[var(--ab-fg)]">{post.category}</li>
            </ol>
          </nav>
        }
      >
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[var(--ab-line)] pt-8 text-sm text-[var(--ab-muted)]">
          <span className="flex items-center gap-3">
            {avatar('size-10')}
            <span>
              <span className="block font-semibold text-[var(--ab-fg)]">{post.author.name}</span>
              <span className="block">{post.author.role}</span>
            </span>
          </span>
          <span>
            <span className="block font-semibold text-[var(--ab-fg)]">Published</span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </span>
          <span>
            <span className="block font-semibold text-[var(--ab-fg)]">Reading time</span>
            {post.readTime}
          </span>
        </div>
      </PageHero>

      <article className="ab-paper pb-24 pt-12 sm:pb-32 sm:pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative aspect-[16/9] overflow-hidden bg-[var(--ab-line)] sm:aspect-[21/9]">
            <img
              src={crop(post.image, 1600, 686)}
              srcSet={`${crop(post.image, 960, 540)} 960w, ${crop(post.image, 1600, 686)} 1600w, ${crop(post.image, 2400, 1029)} 2400w`}
              sizes="(min-width: 1280px) 1216px, 100vw"
              alt=""
              className="size-full object-cover"
            />
          </div>

          <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            {/* Side: topics and way back */}
            <aside className="order-last flex flex-col gap-10 lg:order-first">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-heading text-lg font-black">Topics</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="inline-flex min-h-9 items-center rounded-full border border-[var(--ab-line)] px-4 text-sm font-semibold"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link href="/insights" className="ab-btn ab-btn-ghost mt-10">
                  All insights
                </Link>
              </div>
            </aside>

            {/* Body */}
            <div className="max-w-[68ch] space-y-6 text-lg leading-[1.75] text-[var(--ab-muted)]">
              {blocks.map((block, idx) => {
                if (block.startsWith('# ') || block.startsWith('## ')) {
                  return (
                    <h2
                      key={idx}
                      className="!mt-14 font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-black uppercase leading-[0.95] tracking-[-0.035em] text-[var(--ab-fg)] first:!mt-0"
                    >
                      {block.replace(/^#{1,2} /, '')}
                    </h2>
                  );
                }
                if (block.startsWith('### ')) {
                  const [heading, ...rest] = block.split('\n');
                  return (
                    <div key={idx} className="!mt-10 space-y-3">
                      <h3 className="font-heading text-xl font-black tracking-tight text-[var(--ab-fg)] sm:text-2xl">
                        {heading.replace('### ', '')}
                      </h3>
                      {rest.length > 0 && <p>{renderInline(rest.join(' '))}</p>}
                    </div>
                  );
                }
                return <p key={idx}>{renderInline(block)}</p>;
              })}

              <div className="!mt-16 flex items-center gap-4 border-t border-[var(--ab-line)] pt-8">
                {avatar('size-14')}
                <div className="text-base">
                  <p className="font-semibold text-[var(--ab-fg)]">Written by {post.author.name}</p>
                  <p>{post.author.role}, APEX Creative</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="ab-inverse py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
                Keep reading
              </h2>
              <Link href="/insights" className="ab-btn ab-btn-ghost self-start sm:self-auto">
                All insights
              </Link>
            </div>

            <ul className="mt-14 grid gap-10 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/insights/${rel.slug}`}
                    className="group block outline-none focus-visible:ring-2 focus-visible:ring-[var(--ab-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--ab-bg)]"
                  >
                    <span className="block aspect-[16/10] overflow-hidden bg-[var(--ab-line)]">
                      <img
                        src={crop(rel.image, 960, 600)}
                        srcSet={`${crop(rel.image, 640, 400)} 640w, ${crop(rel.image, 960, 600)} 960w, ${crop(rel.image, 1280, 800)} 1280w`}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="mt-6 flex gap-4 text-sm text-[var(--ab-muted)]">
                      <span className="font-semibold text-[var(--ab-fg)]">{rel.category}</span>
                      <span>{formatDate(rel.publishedAt)}</span>
                    </span>
                    <span className="mt-3 flex items-start justify-between gap-6">
                      <span className="font-heading text-2xl font-black leading-[1.1] tracking-[-0.02em] sm:text-3xl">
                        {rel.title}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--ab-hi)]"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <InsightsCta />
    </div>
  );
}
