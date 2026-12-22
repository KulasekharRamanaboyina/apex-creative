'use client';

import React, { Children, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Layered pinned panels with overscroll (GSAP ScrollTrigger).
 *
 * Each direct child becomes a panel. As you scroll, a panel pins in place and
 * the next one slides up over it. A panel taller than the viewport scrolls
 * through its full height first ("overscroll") and only pins once its bottom
 * edge reaches the bottom of the screen. The panel being covered eases back
 * and dims, scrubbed to the scroll position.
 *
 * The last panel is not pinned so the page flows on into the footer.
 */
export const PinnedPanels: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  // Children.toArray drops null/false children and keys the rest by their
  // original position, so conditional panels keep stable wrappers.
  const items = Children.toArray(children);
  const panelKeys = items.map((child, i) => (React.isValidElement(child) ? child.key : i)).join('|');

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-pin-panel]', root);

      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        if (!next) return;

        // Pin: short panels pin as soon as they reach the top; tall panels
        // scroll all the way through first, then pin by their bottom edge.
        ScrollTrigger.create({
          trigger: panel,
          start: () => (panel.offsetHeight <= window.innerHeight ? 'top top' : 'bottom bottom'),
          endTrigger: next,
          end: 'top top',
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        // Covered panel recedes and dims while the next panel slides over it.
        const content = panel.querySelector<HTMLElement>('[data-pin-content]');
        const shade = panel.querySelector<HTMLElement>('[data-pin-shade]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: next,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        if (content) {
          tl.to(
            content,
            {
              scale: 0.92,
              // Tall panels are pinned by their bottom edge, so shrink toward it.
              transformOrigin: () =>
                panel.offsetHeight <= window.innerHeight ? '50% 50%' : '50% 100%',
              ease: 'none',
            },
            0,
          );
        }
        if (shade) tl.to(shade, { opacity: 0.6, ease: 'none' }, 0);
      });
    }, root);

    // Layout can shift once fonts and images load, or when panel content
    // changes height (filters, accordions, form states): re-measure then.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    let timer: ReturnType<typeof setTimeout> | undefined;
    let primed = false;
    const ro = new ResizeObserver(() => {
      if (!primed) return; // ignore the initial observation
      clearTimeout(timer);
      timer = setTimeout(refresh, 150);
    });
    root.querySelectorAll('[data-pin-content]').forEach((el) => ro.observe(el));
    requestAnimationFrame(() => (primed = true));

    return () => {
      window.removeEventListener('load', refresh);
      ro.disconnect();
      clearTimeout(timer);
      ctx.revert();
    };
    // Rebuild when panels are added or removed (e.g. conditional sections).
  }, [panelKeys]);

  return (
    <div ref={rootRef} className="relative">
      {items.map((child, i) => (
        <div
          key={React.isValidElement(child) && child.key != null ? child.key : i}
          data-pin-panel
          className="relative overflow-hidden bg-[#080908]"
          style={{ zIndex: i + 1 }}
        >
          <div data-pin-content>
            {child}
          </div>
          <div
            data-pin-shade
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[#080908] opacity-0"
          />
        </div>
      ))}
    </div>
  );
};
