'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { RollingTextPreloader } from './RollingTextPreloader';
import { TileTransition } from './TileTransition';
import { markPreloaderDone } from '@/lib/preloader';

/** Pages that open straight away, without the logo splash. */
const NO_SPLASH = ['/services'];

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(() => !NO_SPLASH.includes(pathname.replace(/\/+$/, '')));

  // With no splash to wait for, let page intros start right away.
  useEffect(() => {
    if (!isLoading) markPreloaderDone();
  }, [isLoading]);

  // Initial splash: plays on full page loads / reloads (~1.5s), except on NO_SPLASH pages.
  // RollingTextPreloader calls this when its GSAP timeline completes.
  const finishSplash = () => setIsLoading(false);

  return (
    <>
      {/* Route changes: tile wave covers the screen, then reveals the new page */}
      <TileTransition />

      {/* 02 — INITIAL LUXURY BRAND SPLASH CURTAIN */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="initial-splash-curtain"
            initial={{ clipPath: 'inset(0 0 0 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="apex-preloader-curtain fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#080908] pointer-events-auto"
          >
            <RollingTextPreloader onComplete={finishSplash} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full flex-grow flex flex-col">
        {children}
      </div>
    </>
  );
};
