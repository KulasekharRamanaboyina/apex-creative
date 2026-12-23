'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import lightThemeLogo from '@/assets/black-logo.png';
import darkThemeLogo from '@/assets/logo.png';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileNavVisible, setMobileNavVisible] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('apex-theme');
    const preferredTheme = savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(preferredTheme);
    document.documentElement.dataset.theme = preferredTheme;
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem('apex-theme', nextTheme);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      // On mobile, hide navbar when scrolling down past 50px; reveal on scroll up or top
      if (currentScrollY > 50 && currentScrollY > lastScrollY.current) {
        setMobileNavVisible(false);
      } else {
        setMobileNavVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Services', href: '/services' },
    { name: 'Approach', href: '/approach' },
    { name: 'About', href: '/about' },
    { name: 'Insights', href: '/insights' }
  ];

  // Dock proximity: items near the cursor magnify, drop slightly and gain a pill.
  // Written straight to a CSS variable so mouse moves never re-render React.
  const dockRef = useRef<HTMLElement>(null);
  const dockFrame = useRef(0);

  const updateDock = (clientX: number | null) => {
    cancelAnimationFrame(dockFrame.current);
    dockFrame.current = requestAnimationFrame(() => {
      const items = dockRef.current?.querySelectorAll<HTMLElement>('[data-dock-item]');
      items?.forEach((el) => {
        if (clientX === null) {
          el.style.setProperty('--p', '0');
          return;
        }
        const r = el.getBoundingClientRect();
        const d = Math.abs(clientX - (r.left + r.width / 2));
        const p = Math.max(0, 1 - d / 170);
        el.style.setProperty('--p', (p * p).toFixed(3));
      });
    });
  };

  useEffect(() => () => cancelAnimationFrame(dockFrame.current), []);

  const themeLabel = `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 md:pointer-events-none md:pt-3 ${
        mobileNavVisible || mobileMenuOpen ? 'translate-y-0' : '-translate-y-full md:translate-y-0'
      }`}
    >
      {/* Desktop: inset command-bar dock, centred */}
      <div
        className={`apex-dock pointer-events-auto mx-auto hidden w-fit items-center gap-1 rounded-full py-1.5 pl-4 pr-1.5 md:flex lg:gap-2 ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        <Link href="/" aria-label="APEX CREATIVE home" className="mr-2 inline-flex shrink-0 items-center focus:outline-none lg:mr-3">
          <Image src={theme === 'light' ? lightThemeLogo : darkThemeLogo} alt="APEX CREATIVE" priority className="h-7 w-auto select-none object-contain" />
        </Link>

        <nav
          ref={dockRef}
          aria-label="Primary"
          className="isolate flex items-center gap-0.5"
          onMouseMove={(e) => updateDock(e.clientX)}
          onMouseLeave={() => updateDock(null)}
        >
          {navItems.map(({ name, href }) => {
            const isActive = pathname === href || (href !== '/' && pathname?.startsWith(href));
            return (
              <Link
                key={name}
                href={href}
                data-dock-item
                aria-current={isActive ? 'page' : undefined}
                className={`apex-dock-item inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-[14px] font-medium tracking-[-0.01em] ${isActive ? 'is-active' : ''}`}
              >
                {name}
              </Link>
            );
          })}
        </nav>

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-[color-mix(in_srgb,var(--apex-black)_12%,transparent)]" />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="navbar-theme-toggle apex-nav-icon inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors"
        >
          {theme === 'light'
            ? <Moon size={16} color="#080908" />
            : <Sun size={16} color="#f5f3ef" />}
        </button>
        <Link
          href="/contact"
          className="apex-dock-cta inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full pl-4 pr-1.5 text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-200"
        >
          Start a project
          <span className="apex-dock-cta-arrow inline-flex h-7 w-7 items-center justify-center rounded-full">
            <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Mobile: inset glass capsule, same material as the desktop dock.
          While the drawer is open it inverts, to contrast with the drawer (black in
          light theme; the global dark-theme overrides turn it cream in dark theme). */}
      <div className="px-3 pt-2 sm:px-6 md:hidden">
        <div
          className={`apex-dock flex items-center justify-between rounded-full py-1.5 pl-4 pr-1.5 ${
            mobileMenuOpen || isScrolled ? 'is-scrolled' : ''
          }`}
        >
          <Link href="/" aria-label="APEX CREATIVE home" className="-my-2 inline-flex items-center py-2 focus:outline-none">
            <Image src={theme === 'light' ? lightThemeLogo : darkThemeLogo} alt="APEX CREATIVE" priority className="h-7 w-auto select-none object-contain" />
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="navbar-theme-toggle apex-nav-icon inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors"
            >
              {theme === 'light'
                ? <Moon size={17} color="#080908" />
                : <Sun size={17} color="#f5f3ef" />}
            </button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`apex-mobile-burger relative flex h-10 w-10 flex-col items-center justify-center rounded-full transition-all duration-300 focus:outline-none ${
                mobileMenuOpen ? 'is-open' : ''
              }`}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <div className="w-5 h-4 flex flex-col justify-between items-center relative">
                {/* Top Line */}
                <motion.span
                  animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-[2px] w-5 rounded-full bg-current"
                />

                {/* Middle Line */}
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="w-4 h-[2px] rounded-full bg-current block"
                />

                {/* Bottom Line */}
                <motion.span
                  animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-[2px] w-5 rounded-full bg-current"
                />
              </div>
            </motion.button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu with Staggered Item Animations */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-navigation-drawer"
            className="apex-page fixed inset-0 z-40 md:hidden"
          >
            <div className="ab-paper flex h-dvh w-screen flex-col overflow-y-auto px-5 pb-8 pt-28 sm:px-8">
              <nav aria-label="Mobile" className="border-t border-[var(--ab-line)]">
                <ul>
                  {navItems.map((item, idx) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                    return (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 + idx * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className="group flex min-h-[4.5rem] items-center justify-between gap-4 border-b border-[var(--ab-line)] py-3"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              aria-hidden
                              className={`size-2.5 shrink-0 rounded-full bg-[var(--ab-gold)] transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}
                            />
                            <span className="truncate font-heading text-[clamp(2rem,9vw,2.75rem)] font-black uppercase leading-none tracking-[-0.04em] transition-transform duration-300 group-active:translate-x-1">
                              {item.name}
                            </span>
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            className="size-6 shrink-0 text-[var(--ab-muted)] transition-colors group-hover:text-[var(--ab-fg)]"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-auto flex flex-col gap-6 pt-12"
              >
                <p className="max-w-xs text-lg leading-relaxed text-[var(--ab-muted)]">
                  Have a project in mind? Tell us what you&apos;re building.
                </p>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="ab-btn ab-btn-gold w-full justify-center"
                >
                  Start a project
                </Link>
                <a
                  href="mailto:hello@apexcreative.online"
                  className="self-start text-base font-semibold underline decoration-[var(--ab-gold)] decoration-2 underline-offset-4"
                >
                  hello@apexcreative.online
                </a>
              </motion.div>
            </div>
          </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
};
