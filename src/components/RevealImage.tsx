import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  speed?: number;
  immediate?: boolean;
}

export const RevealImage: React.FC<RevealImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel,
  speed,
  immediate = false,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  const { refreshScrollTrigger } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const img = imgRef.current;
      if (!wrap || !img || failed) return;

      if (prefersReducedMotion) {
        gsap.set(wrap, { clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(img, { scale: 1, yPercent: 0 });
        return;
      }

      if (immediate) {
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out' }
        );
        gsap.fromTo(
          img,
          { scale: 1.25 },
          { scale: 1, duration: 1.4, ease: 'expo.out' }
        );
      } else {
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 86%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.25 },
          {
            scale: 1,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (typeof speed === 'number' && !isTouch) {
        const yDelta = (speed - 1) * 35;
        gsap.fromTo(
          img,
          { yPercent: -yDelta },
          {
            yPercent: yDelta,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: wrapRef, dependencies: [prefersReducedMotion, isTouch, failed, speed, immediate] }
  );

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-navy via-[#131D52] to-[#1B2660] text-on-navy flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="mb-3 opacity-80">
          <rect width="36" height="36" rx="4" fill="#FFFFFF" fillOpacity="0.1" />
          <path d="M18 7L26 14.5L18 22L10 14.5L18 7Z" stroke="#C8F56A" strokeWidth="2" />
          <circle cx="18" cy="25.5" r="2.5" fill="#E87722" />
        </svg>
        <span className="font-label text-label-sm uppercase text-lime">
          {fallbackLabel || 'Vivekananda ShikyaKendra'}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      data-speed={speed}
      className={`relative overflow-hidden ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => refreshScrollTrigger()}
        onError={() => setFailed(true)}
        className={`will-change-transform ${imgClassName}`}
      />
    </div>
  );
};
