import { constructMetadata } from '@/lib/seo/metadata';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata = constructMetadata({
  title: 'Terms of Service',
  description: 'APEX CREATIVE Terms of Service and Website Usage Terms.',
  canonicalUrl: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      lines={['Terms of', 'service.']}
      effective="October 2026"
      intro="By accessing or using the APEX CREATIVE website, you agree to comply with and be bound by the following terms of service."
      sections={[
        {
          title: 'Intellectual property',
          body: 'All brand identity elements, signature color systems, typography layouts, geometric lockups, and creative lab concepts displayed on this website are the exclusive intellectual property of APEX CREATIVE.',
        },
        {
          title: 'Permitted use',
          body: 'You may inspect and download official brand assets from our public registry for verification and evaluation purposes. Unauthorized modification or reproduction of official logos is strictly prohibited under brand governance rules.',
        },
      ]}
    />
  );
}
