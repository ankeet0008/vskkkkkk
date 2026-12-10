import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  isLocked: boolean;
  lockScroll: (lockId: string) => void;
  unlockScroll: (lockId: string) => void;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { duration?: number; immediate?: boolean; offset?: number }
  ) => void;
  refreshScrollTrigger: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  isLocked: false,
  lockScroll: () => {},
  unlockScroll: () => {},
  scrollTo: () => {},
  refreshScrollTrigger: () => {},
});

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const locksRef = useRef<Set<string>>(new Set());
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null;
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    if (locksRef.current.size > 0) {
      lenis.stop();
    }

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  const syncLockState = useCallback(() => {
    const locked = locksRef.current.size > 0;
    setIsLocked(locked);
    if (locked) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }, []);

  const lockScroll = useCallback(
    (lockId: string) => {
      locksRef.current.add(lockId);
      syncLockState();
    },
    [syncLockState]
  );

  const unlockScroll = useCallback(
    (lockId: string) => {
      locksRef.current.delete(lockId);
      syncLockState();
    },
    [syncLockState]
  );

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { duration?: number; immediate?: boolean; offset?: number }
    ) => {
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, {
          duration: options?.duration ?? 1.2,
          immediate: options?.immediate ?? false,
          offset: options?.offset ?? 0,
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({
          top: target,
          behavior: options?.immediate || prefersReducedMotion ? 'auto' : 'smooth',
        });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: options?.immediate || prefersReducedMotion ? 'auto' : 'smooth' });
        }
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: options?.immediate || prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [prefersReducedMotion]
  );

  const refreshScrollTrigger = useCallback(() => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisInstance,
        isLocked,
        lockScroll,
        unlockScroll,
        scrollTo,
        refreshScrollTrigger,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
};

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
