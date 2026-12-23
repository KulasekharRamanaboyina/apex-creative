import { constructMetadata } from '@/lib/seo/metadata';
import { ContactForm, ContactHero } from '@/components/contact/ContactSections';

export const metadata = constructMetadata({
  title: 'Start a Project',
  description:
    'Tell APEX CREATIVE about your project. We reply within 24 business hours with next steps.',
  canonicalUrl: '/contact',
});

export default function ContactPage() {
  return (
    <div className="apex-page">
      <ContactHero />
      <ContactForm />
    </div>
  );
}
