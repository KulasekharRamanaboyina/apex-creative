'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RollingTextPreloader } from './RollingTextPreloader';
import { TileTransition } from './TileTransition';
import { markPreloaderDone } from '@/lib/preloader';

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  // Initial splash: plays on every full page load / reload (~1.5s).
  // RollingTextPreloader calls this when its GSAP timeline completes.
  const finishSplash = () => {
    setIsLoading(false);
    markPreloaderDone();
  };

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
