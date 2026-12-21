'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/*
 * Tile page transition (after ReactHive's "Tile Page Transition").
 *
 * Clicking an internal link grows a wave of square tiles outward from the click
 * point until they cover the screen, shows the destination page's name, swaps
 * the route underneath, then shrinks the tiles away outward from the same point.
 *
 * Skipped on the mobile layout (< 768px) and for reduced motion.
 *
 * Plain DOM + GSAP so React never re-renders the tiles. Next's <Link> skips its
 * own navigation when the click is defaultPrevented, so we drive the router.
 */

const PAGE_NAMES: Record<string, string> = {
  '/': 'Home',
  '/services': 'Services',
  '/approach': 'Approach',
  '/about': 'About',
  '/insights': 'Insights',
  '/work': 'Work',
  '/contact': 'Contact',
  '/privacy': 'Privacy',
  '/terms': 'Terms',
};

const pageName = (path: string) => {
  if (PAGE_NAMES[path]) return PAGE_NAMES[path];
  const last = path.split('/').filter(Boolean).pop() ?? '';
  return decodeURIComponent(last)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

const normalise = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export const TileTransition: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const waiters = useRef<Array<(p: string) => void>>([]);
  const busy = useRef(false);

  // Resolve anyone waiting for the route to land.
  useEffect(() => {
    pathRef.current = pathname;
    const pending = waiters.current;
    waiters.current = [];
    pending.forEach((resolve) => resolve(pathname));
  }, [pathname]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Desktop/tablet only: below the md breakpoint (mobile navbar layout) pages switch normally.
    const mobileLayout = window.matchMedia('(max-width: 767px)');

    const waitForPath = (target: string, timeoutMs: number) =>
      new Promise<void>((resolve) => {
        if (normalise(pathRef.current) === target) return resolve();
        const timer = window.setTimeout(resolve, timeoutMs);
        const check = (p: string) => {
          if (normalise(p) === target) {
            window.clearTimeout(timer);
            resolve();
          } else {
            waiters.current.push(check);
          }
        };
        waiters.current.push(check);
      });

    const run = async (href: string, target: string, clickX: number, clickY: number) => {
      busy.current = true;
      const { gsap } = await import('gsap');

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const size = vw < 640 ? 64 : vw < 1280 ? 88 : 104;
      const cols = Math.ceil(vw / size);
      const rows = Math.ceil(vh / size);
      const cw = vw / cols;
      const ch = vh / rows;

      const overlay = document.createElement('div');
      overlay.className = 'apex-tile-transition';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      overlay.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

      const frag = document.createDocumentFragment();
      const tiles: HTMLDivElement[] = [];
      for (let i = 0; i < rows * cols; i++) {
        const t = document.createElement('div');
        t.className = 'apex-tile';
        tiles.push(t);
        frag.appendChild(t);
      }
      overlay.appendChild(frag);

      const label = document.createElement('div');
      label.className = 'apex-tile-label';
      label.innerHTML = `<span class="apex-tile-label-kicker">APEX · CREATIVE</span><span class="apex-tile-label-name"></span>`;
      (label.querySelector('.apex-tile-label-name') as HTMLElement).textContent = pageName(target);
      overlay.appendChild(label);
      document.body.appendChild(overlay);

      // Wave origin: the tile under the cursor (or the screen centre for keyboard clicks).
      const col = Math.min(cols - 1, Math.max(0, Math.floor(clickX / cw)));
      const row = Math.min(rows - 1, Math.max(0, Math.floor(clickY / ch)));
      const origin = row * cols + col;

      gsap.set(tiles, { scale: 0, borderRadius: '28%' });
      gsap.set(label, { autoAlpha: 0, y: 14 });

      // 1. Cover: tiles grow outward from the click.
      await gsap.to(tiles, {
        scale: 1.02,
        borderRadius: '0%',
        duration: 0.38,
        ease: 'power2.out',
        stagger: { grid: [rows, cols], from: origin, amount: 0.34 },
      });

      // 2. Destination name, while the route swaps underneath.
      gsap.to(label, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' });
      router.push(href);
      await Promise.all([waitForPath(target, 5000), new Promise((r) => setTimeout(r, 420))]);
      // Let the new page paint before revealing it.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      // 3. Reveal: name out, tiles shrink away outward from the same point.
      await gsap.to(label, { autoAlpha: 0, y: -10, duration: 0.2, ease: 'power2.in' });
      await gsap.to(tiles, {
        scale: 0,
        borderRadius: '28%',
        duration: 0.4,
        ease: 'power2.in',
        stagger: { grid: [rows, cols], from: origin, amount: 0.38 },
      });

      overlay.remove();
      busy.current = false;
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || !a.href) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download') || a.dataset.noTransition !== undefined) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const target = normalise(url.pathname);
      // Same page (incl. #hash jumps): leave it to the browser / Next.
      if (target === normalise(window.location.pathname)) return;
      if (reduceMotion.matches || mobileLayout.matches) return;

      e.preventDefault();
      if (busy.current) return;
      const rect = a.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      void run(url.pathname + url.search + url.hash, target, x, y);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
};
