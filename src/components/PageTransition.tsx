import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PageTransitionProps {
  children: (displayLocation: ReturnType<typeof useLocation>) => React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (location.pathname === displayLocation.pathname) {
      setDisplayLocation(location);
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) scrollTo(target, { duration: 0.9, offset: -96 });
      }
      return;
    }

    const el = containerRef.current;
    if (!el || prefersReducedMotion) {
      setDisplayLocation(location);
      window.scrollTo(0, 0);
      ScrollTrigger.getAll().forEach((t) => {
        if (!t.vars.id?.toString().startsWith('persistent-')) t.kill();
      });
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    let cancelled = false;
    const tweenOut = gsap.to(el, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      onComplete: () => {
        if (cancelled) return;
        ScrollTrigger.getAll().forEach((t) => {
          if (!t.vars.id?.toString().startsWith('persistent-')) t.kill();
        });
        scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
        setDisplayLocation(location);

        window.requestAnimationFrame(() => {
          if (cancelled) return;
          ScrollTrigger.refresh();
          gsap.fromTo(
            el,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.3,
              ease: 'power2.out',
              clearProps: 'opacity',
              onComplete: () => {
                ScrollTrigger.refresh();
                if (location.hash) {
                  const target = document.getElementById(location.hash.slice(1));
                  if (target) scrollTo(target, { duration: 0.9, offset: -96 });
                }
              },
            }
          );
        });
      },
    });

    return () => {
      cancelled = true;
      tweenOut.kill();
    };
  }, [location, displayLocation.pathname, prefersReducedMotion, scrollTo]);

  return (
    <div ref={containerRef} className="w-full">
      {children(displayLocation)}
    </div>
  );
};
