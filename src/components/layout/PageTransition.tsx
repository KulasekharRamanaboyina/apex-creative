'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { RollingTextPreloader } from './RollingTextPreloader';
import { markPreloaderDone } from '@/lib/preloader';

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  const [routeChanging, setRouteChanging] = useState(false);

  // Initial splash: plays on every full page load / reload (~1.5s).
  // RollingTextPreloader calls this when its GSAP timeline completes.
  const finishSplash = () => {
    setIsLoading(false);
    markPreloaderDone();
  };

  // Top Page Route Progress Bar on Navigation
  useEffect(() => {
    setRouteChanging(true);
    const timer = setTimeout(() => {
      setRouteChanging(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* 01 — TOP ROUTE PROGRESS BAR (APEX SIGNATURE GRADIENT) */}
      <AnimatePresence>
        {routeChanging && (
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="fixed top-0 left-0 right-0 h-[3px] apex-gradient-bg z-[9999] pointer-events-none shadow-md shadow-[#ffc900]/30"
          />
        )}
      </AnimatePresence>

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

      {/* 03 — ROUTE CONTENT PAGE TRANSITION WRAPPER */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(2px)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex-grow flex flex-col"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
};
