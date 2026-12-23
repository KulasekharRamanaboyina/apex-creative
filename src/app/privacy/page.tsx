import { constructMetadata } from '@/lib/seo/metadata';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata = constructMetadata({
  title: 'Privacy Policy',
  description: 'APEX CREATIVE Privacy Policy and Data Governance Statement.',
  canonicalUrl: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      lines={['Privacy', 'policy.']}
      effective="October 2026"
      intro="At APEX CREATIVE, we prioritize data privacy and transparency. This Privacy Policy outlines how we collect, use, and protect information submitted via our digital flagship website."
      sections={[
        {
          title: 'Data collection',
          body: 'We collect personal information (such as your name, corporate email address, and project brief details) only when voluntarily submitted via our project inquiry forms.',
        },
        {
          title: 'Use of information',
          body: 'Information collected is strictly used to evaluate project inquiries, respond to corporate briefs, and provide requested services. We never sell or transfer your data to third-party data brokers.',
        },
        {
          title: 'Security governance',
          body: 'We implement industry-standard encryption protocols and administrative safeguards to prevent unauthorized access or disclosure of confidential project briefs.',
        },
      ]}
    />
  );
}
