import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { PHOTO_STRIP_ITEMS, PhotoStripItem } from '../data/schoolData';
import { useSmoothScroll } from './SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PhotoStripProps {
  items?: PhotoStripItem[];
}

export const PhotoStrip: React.FC<PhotoStripProps> = ({ items = PHOTO_STRIP_ITEMS }) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});

  const { refreshScrollTrigger } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const root = scopeRef.current;
      const track = trackRef.current;
      if (!root || !track) return;

      const masks = track.querySelectorAll<HTMLElement>('.strip-card-mask');
      const imgs = track.querySelectorAll<HTMLElement>('.strip-card-img');

      if (prefersReducedMotion) {
        gsap.set(masks, { clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(imgs, { scale: 1 });
        gsap.set(track, { xPercent: 0 });
        return;
      }

      gsap.fromTo(
        masks,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgs,
        { scale: 1.2 },
        {
          scale: 1,
          duration: 1.25,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        }
      );

      if (!isTouch) {
        gsap.to(track, {
          xPercent: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });

        const cards = track.querySelectorAll<HTMLElement>('.strip-card');
        cards.forEach((card) => {
          const speed = Number(card.dataset.speed || '1');
          const offset = (speed - 1) * 140;
          if (Math.abs(offset) < 1) return;
          gsap.fromTo(
            card,
            { y: -offset },
            {
              y: offset,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });
      }
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch] }
  );

  return (
    <section
      ref={scopeRef}
      className="relative py-section-md overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <div
          ref={trackRef}
          className="flex items-start gap-gutter-lg overflow-x-auto md:overflow-visible pb-4 will-change-transform"
        >
          {items.map((item, idx) => (
            <div
              key={item.label}
              data-speed={item.speed}
              className={`strip-card shrink-0 ${item.widthClass} ${item.offsetClass}`}
            >
              <div className="strip-card-mask aspect-[4/5] rounded-sm overflow-hidden bg-light-surface-container">
                {!failedIndices[idx] ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    onLoad={() => refreshScrollTrigger()}
                    onError={() => setFailedIndices((prev) => ({ ...prev, [idx]: true }))}
                    className="strip-card-img w-full h-full object-cover will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full bg-navy flex items-center justify-center p-4 text-center">
                    <span className="font-label text-label-sm uppercase text-lime">{item.label}</span>
                  </div>
                )}
              </div>
              <span className="font-mono text-mono-sm text-body-grey mt-2.5 block">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right-Edge Soft Gradient Fade Mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-0 right-0 bottom-0 w-24 lg:w-36 bg-gradient-to-l from-light-surface via-light-surface/75 to-transparent z-10"
      />
    </section>
  );
};
