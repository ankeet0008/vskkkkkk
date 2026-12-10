import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';
import { INSIGHT_ARTICLES } from '../data/schoolData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Button } from './Button';

export const FeaturedCarousel: React.FC = () => {
  const slides = INSIGHT_ARTICLES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scopeRef = useRef<HTMLDivElement | null>(null);
  const digitTrackRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const pointerStartXRef = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const current = slides[activeIndex];

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  // Drag / Swipe pointer handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  // Autoplay progress bar + 6s slide advance (pauses on hover)
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const bar = progressRef.current;
    if (bar) {
      gsap.killTweensOf(bar);
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 6,
          ease: 'none',
          onComplete: () => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
          },
        }
      );
    } else {
      const timer = window.setTimeout(goNext, 6000);
      return () => window.clearTimeout(timer);
    }

    return () => {
      if (bar) gsap.killTweensOf(bar);
    };
  }, [activeIndex, isPaused, prefersReducedMotion, slides.length]);

  // Slide image parallax, masked title reveal, and vertical rolling digit counter
  useGSAP(
    () => {
      if (digitTrackRef.current) {
        if (prefersReducedMotion) {
          gsap.set(digitTrackRef.current, { y: `${-activeIndex}em` });
        } else {
          gsap.to(digitTrackRef.current, {
            y: `${-activeIndex}em`,
            duration: 0.55,
            ease: 'expo.out',
          });
        }
      }

      if (prefersReducedMotion) return;

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0.4, scale: 1.08, xPercent: 4 },
          { opacity: 1, scale: 1, xPercent: 0, duration: 0.8, ease: 'expo.out' }
        );
      }

      if (titleWrapRef.current) {
        const lines = titleWrapRef.current.querySelectorAll('.carousel-line-inner');
        gsap.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'expo.out' }
        );
      }
    },
    { scope: scopeRef, dependencies: [activeIndex, prefersReducedMotion] }
  );

  return (
    <div
      ref={scopeRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured campus updates"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative rounded-md overflow-hidden bg-navy text-on-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime select-none"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px] lg:min-h-[540px]">
        {/* Left Image with Parallax Slide Transition */}
        <div className="lg:col-span-7 relative h-[320px] lg:h-auto overflow-hidden bg-dark-surface-container">
          <img
            ref={imageRef}
            key={current.img}
            src={current.img}
            alt={current.imgAlt}
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent lg:hidden" />
        </div>

        {/* Right Details + Rolling Counter + Controls */}
        <div className="lg:col-span-5 p-gutter-lg sm:p-gutter-xl lg:p-12 flex flex-col justify-between gap-gutter-lg">
          {/* Top Bar: Vertically Rolling Counter "01 / 04" + Prev/Next */}
          <div className="flex items-center justify-between gap-4 border-b border-dark-outline-variant pb-gutter-md">
            <div className="font-mono text-mono-sm text-lime tabular-nums flex items-center">
              <span>0</span>
              <span className="inline-block h-[1.15em] overflow-hidden align-middle">
                <span ref={digitTrackRef} className="flex flex-col will-change-transform">
                  {slides.map((_, idx) => (
                    <span key={idx} className="h-[1.15em] leading-[1.15em] inline-block">
                      {idx + 1}
                    </span>
                  ))}
                </span>
              </span>
              <span className="mx-1.5 text-dark-on-surface-variant">/</span>
              <span className="text-dark-on-surface-variant">0{slides.length}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous featured story"
                className="w-10 h-10 border border-dark-outline-variant rounded-sm inline-flex items-center justify-center text-on-navy hover:border-lime hover:text-lime transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next featured story"
                className="w-10 h-10 border border-dark-outline-variant rounded-sm inline-flex items-center justify-center text-on-navy hover:border-lime hover:text-lime transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          {/* Middle: Category, Masked Title Reveal, Excerpt */}
          <div ref={titleWrapRef} className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <span className="font-label text-label-sm uppercase text-lime">{current.category}</span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                {current.date}
              </span>
            </div>

            <div className="overflow-hidden">
              <h3 className="carousel-line-inner font-headline text-headline-lg text-on-navy">
                <Link to={`/insights/${current.slug}`} className="hover:text-lime transition-colors">
                  {current.title}
                </Link>
              </h3>
            </div>

            <div className="overflow-hidden">
              <p className="carousel-line-inner font-body text-body-lg text-dark-on-surface-variant">
                {current.excerpt}
              </p>
            </div>
          </div>

          {/* Bottom: Read Article CTA + Autoplay Progress */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-4">
              <Button to={`/insights/${current.slug}`} variant="primary">
                Read Full Story
              </Button>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                {isPaused ? 'Paused' : 'Auto · 6s'}
              </span>
            </div>

            <div className="w-full h-[2px] bg-dark-outline-variant overflow-hidden" aria-hidden="true">
              <div
                ref={progressRef}
                className="w-full h-full bg-lime origin-left scale-x-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
