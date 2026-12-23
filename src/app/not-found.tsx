import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';

const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' },
];

export default function NotFoundPage() {
  return (
    <div className="apex-page">
      <PageHero
        lines={['Page not', 'found.']}
        intro="The page you're looking for doesn't exist or has moved. Try one of these instead."
        actions={
          <>
            <Link href="/" className="ab-btn ab-btn-gold">
              Back to home
            </Link>
            <Link href="/contact" className="ab-btn ab-btn-ghost">
              Contact us
            </Link>
          </>
        }
      >
        <nav aria-label="Popular pages" className="mt-14 border-t border-[var(--ab-line)] sm:mt-16">
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l, i) => (
              <li key={l.href} className={`border-b border-[var(--ab-line)] lg:border-b-0 ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
                <Link
                  href={l.href}
                  className={`block py-6 ${i === 0 ? '' : i === 2 ? 'lg:pl-6' : 'pl-4 lg:pl-6'} font-heading text-2xl font-black tracking-tight transition-colors hover:text-[var(--ab-hi)] sm:text-3xl`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
    </div>
  );
}
