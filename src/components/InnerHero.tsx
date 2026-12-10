import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface InnerHeroProps {
  sectionLabel: string;
  headlineLines: string[];
  imageSrc: string;
  imageAlt: string;
  subtitle?: string;
}

export const InnerHero: React.FC<InnerHeroProps> = ({
  sectionLabel,
  headlineLines,
  imageSrc,
  imageAlt,
  subtitle,
}) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { refreshScrollTrigger } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const root = scopeRef.current;
      const img = imgRef.current;
      const bar = progressRef.current;
      if (!root) return;

      const lines = root.querySelectorAll('.hero-line-inner');

      if (prefersReducedMotion) {
        gsap.set(lines, { yPercent: 0, opacity: 1 });
        if (img) gsap.set(img, { scale: 1, opacity: 1, yPercent: 0 });
        if (bar) gsap.set(bar, { scaleX: 1 });
        return;
      }

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out' }
        );

        if (!isTouch) {
          gsap.fromTo(
            img,
            { yPercent: 0 },
            {
              yPercent: 15,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      gsap.fromTo(
        lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'expo.out',
          delay: 0.12,
        }
      );

      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 6,
            ease: 'none',
            repeat: -1,
          }
        );
      }
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch, imageSrc] }
  );

  return (
    <section
      ref={scopeRef}
      className="pt-gutter-md pb-section-md px-page-margin-mobile lg:px-page-margin-desktop max-w-[1440px] mx-auto"
    >
      <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] rounded-lg overflow-hidden bg-navy">
        {!imgFailed ? (
          <img
            ref={imgRef}
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onLoad={() => refreshScrollTrigger()}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover will-change-transform"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-navy via-[#131D52] to-[#1B2660]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/20" />

        {/* Content Overlay */}
        <div className="absolute inset-0 p-gutter-lg sm:p-gutter-xl lg:p-12 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-lime inline-block" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-lime">{sectionLabel}</span>
          </div>

          <div className="flex flex-col gap-6 max-w-4xl">
            <h1 className="font-display text-display-lg text-on-navy">
              {headlineLines.map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <span className="hero-line-inner block will-change-transform">{line}</span>
                </span>
              ))}
            </h1>

            {subtitle && (
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-xl">
                {subtitle}
              </p>
            )}

            {/* Thin White Progress Bar Bottom-Left (120px x 2px, 6s repeating linear) */}
            <div className="w-[120px] h-[2px] bg-white/30 overflow-hidden mt-2" aria-hidden="true">
              <div
                ref={progressRef}
                className="w-full h-full bg-white origin-left will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
