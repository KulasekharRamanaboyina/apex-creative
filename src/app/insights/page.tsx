import { INITIAL_POSTS } from '@/lib/sanity/posts';
import { constructMetadata } from '@/lib/seo/metadata';
import { Insights, InsightsCta } from '@/components/insights/InsightsSections';

export const metadata = constructMetadata({
  title: 'Insights',
  description:
    'Articles on brand identity, visual design science, performance marketing, and digital web architecture by APEX CREATIVE.',
  canonicalUrl: '/insights',
});

export default function InsightsOverviewPage() {
  return (
    <div className="apex-page">
      <Insights posts={INITIAL_POSTS} />
      <InsightsCta />
    </div>
  );
}
