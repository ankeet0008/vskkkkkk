import React, { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { IMAGES } from '../data/schoolData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PreloaderProps {
  onHeroReady: () => void;
}

const TEN_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const ONES_DIGITS = [
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  '0',
];

export const Preloader: React.FC<PreloaderProps> = ({ onHeroReady }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('vsk_preloader_done') !== '1';
    } catch {
      return true;
    }
  });

  const [heroImgReady, setHeroImgReady] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const counterWrapRef = useRef<HTMLDivElement | null>(null);
  const hundredsRef = useRef<HTMLDivElement | null>(null);
  const tensRef = useRef<HTMLDivElement | null>(null);
  const onesRef = useRef<HTMLDivElement | null>(null);
  const countStartedRef = useRef(false);
  const readyCalledRef = useRef(false);

  const fireHeroReady = () => {
    if (readyCalledRef.current) return;
    readyCalledRef.current = true;
    onHeroReady();
  };

  // Preload the primary hero image before or alongside animation, with timeout safeguard
  useEffect(() => {
    if (!shouldRender || prefersReducedMotion) {
      fireHeroReady();
      setShouldRender(false);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = IMAGES.heroSchoolChildren;

    const markReady = () => {
      if (!cancelled) setHeroImgReady(true);
    };

    if (img.complete) {
      markReady();
    } else {
      img.onload = markReady;
      img.onerror = markReady;
    }

    const fallbackTimer = window.setTimeout(markReady, 1400);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [shouldRender, prefersReducedMotion]);

  useGSAP(
    () => {
      if (!shouldRender || prefersReducedMotion || !heroImgReady || countStartedRef.current) {
        return;
      }
      countStartedRef.current = true;

      const root = rootRef.current;
      const counterWrap = counterWrapRef.current;
      const hundreds = hundredsRef.current;
      const tens = tensRef.current;
      const ones = onesRef.current;
      if (!root || !counterWrap || !hundreds || !tens || !ones) return;

      const progress = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem('vsk_preloader_done', '1');
          } catch {
            // ignore storage errors
          }
          setShouldRender(false);
          fireHeroReady();
        },
      });

      // Continuous vertical slot-machine rolling driven by progress 0 -> 100
      tl.to(progress, {
        value: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = progress.value;
          // Hundreds column: 0 until ~94, then smoothly slides to 1
          const hundredsFrac = gsap.utils.clamp(0, 1, (v - 93) / 7);
          gsap.set(hundreds, { y: `${-hundredsFrac * 1}em` });

          // Tens column: 11 items (0..9..0), smoothly translates through 10em total
          const tensProgress = (v / 100) * 10;
          gsap.set(tens, { y: `${-tensProgress}em` });

          // Ones column: cycles twice visibly through 20em total for crisp rolling feel
          const onesProgress = (v / 100) * 20;
          gsap.set(ones, { y: `${-onesProgress}em` });
        },
      })
        .to(counterWrap, {
          y: -24,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
        })
        .add(() => {
          // Trigger hero reveal slightly as curtain starts rising for crisp continuity
          fireHeroReady();
        }, '-=0.15')
        .to(root, {
          yPercent: -100,
          duration: 0.9,
          ease: 'expo.inOut',
        });
    },
    { scope: rootRef, dependencies: [shouldRender, prefersReducedMotion, heroImgReady] }
  );

  const handleSkip = () => {
    try {
      sessionStorage.setItem('vsk_preloader_done', '1');
    } catch {
      // ignore storage errors
    }
    if (!rootRef.current || prefersReducedMotion) {
      setShouldRender(false);
      fireHeroReady();
      return;
    }
    gsap.killTweensOf([rootRef.current, counterWrapRef.current, hundredsRef.current, tensRef.current, onesRef.current]);
    gsap.to(rootRef.current, {
      yPercent: -100,
      duration: 0.55,
      ease: 'expo.inOut',
      onComplete: () => {
        setShouldRender(false);
        fireHeroReady();
      },
    });
  };

  if (!shouldRender) return null;

  return (
    <div
      ref={rootRef}
      id="preloader"
      aria-label="Loading Vivekananda ShikyaKendra"
      className="fixed inset-0 z-[100] bg-light-surface flex flex-col justify-between p-page-margin-mobile md:p-page-margin-desktop"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="font-label text-label-sm uppercase text-navy">
          Vivekananda ShikyaKendra
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="font-label text-label-sm uppercase text-body-grey hover:text-navy transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Bottom Row: Large Slot-Machine Counter Bottom-Left + Tagline Right */}
      <div className="flex flex-col-reverse md:flex-row md:items-end justify-between gap-6 border-t border-divider pt-gutter-lg">
        <div
          ref={counterWrapRef}
          className="font-stat font-light text-[clamp(4.5rem,11vw,9rem)] leading-none tracking-[-0.04em] text-navy tabular-nums flex items-baseline select-none"
        >
          {/* Hundreds */}
          <span className="inline-block h-[1em] overflow-hidden">
            <span ref={hundredsRef} className="flex flex-col will-change-transform">
              <span className="h-[1em] leading-[1em] inline-block opacity-20">0</span>
              <span className="h-[1em] leading-[1em] inline-block">1</span>
            </span>
          </span>

          {/* Tens */}
          <span className="inline-block h-[1em] overflow-hidden">
            <span ref={tensRef} className="flex flex-col will-change-transform">
              {TEN_DIGITS.map((digit, idx) => (
                <span key={idx} className="h-[1em] leading-[1em] inline-block">
                  {digit}
                </span>
              ))}
            </span>
          </span>

          {/* Ones */}
          <span className="inline-block h-[1em] overflow-hidden">
            <span ref={onesRef} className="flex flex-col will-change-transform">
              {ONES_DIGITS.map((digit, idx) => (
                <span key={idx} className="h-[1em] leading-[1em] inline-block">
                  {digit}
                </span>
              ))}
            </span>
          </span>

          <span className="ml-1 text-[0.55em] text-headline-muted font-light">%</span>
        </div>

        <p className="font-body text-body-md text-body-grey max-w-xs">
          Nurturing fearless minds in Kuruda, Bahanaga, Balasore, Odisha.
        </p>
      </div>
    </div>
  );
};
