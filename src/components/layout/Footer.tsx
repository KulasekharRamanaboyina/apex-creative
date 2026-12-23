'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import lightThemeLogo from '@/assets/black-logo.png';
import darkThemeLogo from '@/assets/logo.png';
import { SERVICE_PILLARS } from '@/lib/services/data';

const CONTACT_EMAIL = 'hello@apexcreative.online';

const COMPANY_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/approach', label: 'Approach' },
  { href: '/work', label: 'Work' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  {
    href: 'https://www.instagram.com/__apexcreative_?dlrf=MXJvMXY5cmRrMGptMQ==',
    label: 'Instagram',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    href: 'https://linkedin.com',
    label: 'LinkedIn',
    path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
  },
  {
    href: 'https://twitter.com',
    label: 'X (Twitter)',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    href: 'https://github.com',
    label: 'GitHub',
    path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z',
  },
];

const linkClass =
  'text-base text-[var(--ab-muted)] transition-colors hover:text-[var(--ab-fg)] focus-visible:text-[var(--ab-fg)] focus-visible:outline-none';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="apex-page">
      <div className="ab-paper border-t border-[var(--ab-line)]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Newsletter */}
          <div className="grid gap-10 border-b border-[var(--ab-line)] py-16 sm:py-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <div>
              <h2 className="font-heading text-[clamp(2rem,4.4vw,3.75rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
                Notes from the studio, monthly
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--ab-muted)]">
                Short reads on brand, design and growth. No spam, unsubscribe any time.
              </p>
            </div>

            <form onSubmit={onSubscribe} className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <label className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--ab-muted)]">Your email</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 w-full border-0 border-b-2 border-[var(--ab-line)] bg-transparent px-0 py-3 text-lg text-[var(--ab-fg)] outline-none transition-colors placeholder:text-[var(--ab-muted)] placeholder:opacity-60 focus:border-[var(--ab-gold)] sm:text-xl"
                />
              </label>
              <button type="submit" className="ab-btn ab-btn-gold min-h-12 shrink-0 cursor-pointer" aria-live="polite">
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" aria-label="APEX CREATIVE home" className="inline-flex">
                <Image
                  src={theme === 'light' ? lightThemeLogo : darkThemeLogo}
                  alt="APEX CREATIVE"
                  width={120}
                  height={59}
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[var(--ab-muted)]">
                A design and digital marketing agency for brands that want to move fast. Brand, creative, websites
                and growth, handled by one senior team.
              </p>
              <ul className="mt-6 flex gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-full border-2 border-[var(--ab-line)] transition-colors hover:border-[var(--ab-gold)] hover:bg-[var(--ab-gold)] hover:text-[#080908] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-gold)]"
                    >
                      <svg aria-hidden className="size-4 fill-current" viewBox="0 0 24 24">
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Services">
              <h2 className="text-sm font-semibold">Services</h2>
              <ul className="mt-4 space-y-3">
                {SERVICE_PILLARS.map((p) => (
                  <li key={p.id}>
                    <Link href={`/services#${p.id.toLowerCase()}`} className={linkClass}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className="text-sm font-semibold">Company</h2>
              <ul className="mt-4 space-y-3">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-sm font-semibold">Get in touch</h2>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-4 block font-heading text-lg font-black tracking-tight underline decoration-[var(--ab-gold)] decoration-2 underline-offset-[6px] [overflow-wrap:anywhere] hover:text-[var(--ab-hi)]"
              >
                {CONTACT_EMAIL}
              </a>
              <Link
                href="/contact"
                className="group mt-5 inline-flex items-center gap-2 text-base font-semibold text-[var(--ab-muted)] transition-colors hover:text-[var(--ab-fg)]"
              >
                Start a project
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2.5}
                />
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col-reverse gap-5 border-t border-[var(--ab-line)] py-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--ab-muted)]">
              <span>© {new Date().getFullYear()} APEX CREATIVE</span>
              <Link href="/privacy" className="transition-colors hover:text-[var(--ab-fg)]">
                Privacy policy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-[var(--ab-fg)]">
                Terms of service
              </Link>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--ab-hi)]"
            >
              Back to top
              <span className="grid size-9 place-items-center rounded-full border-2 border-[var(--ab-line)] transition-colors group-hover:border-[var(--ab-gold)] group-hover:bg-[var(--ab-gold)] group-hover:text-[#080908]">
                <ArrowUp aria-hidden className="size-4" strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
