import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Button } from './Button';

export interface ProgrammeItem {
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  description: string;
  details: string[];
  thumbSrc: string;
  thumbAlt: string;
  to?: string;
}

interface ProgrammeListProps {
  items: ProgrammeItem[];
}

export const ProgrammeList: React.FC<ProgrammeListProps> = ({ items }) => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const floatThumbRef = useRef<HTMLDivElement | null>(null);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoveredThumb, setHoveredThumb] = useState<{ src: string; alt: string } | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const blocks = root.querySelectorAll<HTMLElement>('.prog-block');
      const lines = root.querySelectorAll<HTMLElement>('.prog-line');

      if (!prefersReducedMotion) {
        blocks.forEach((block, i) => {
          const inner = block.querySelectorAll('.prog-stagger');
          const line = lines[i];

          if (line) {
            gsap.fromTo(
              line,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: block,
                  start: 'top 85%',
                  once: true,
                },
              }
            );
          }

          gsap.fromTo(
            inner,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      }

      if (floatThumbRef.current && !isTouch && !prefersReducedMotion) {
        xToRef.current = gsap.quickTo(floatThumbRef.current, 'x', {
          duration: 0.35,
          ease: 'power3.out',
        });
        yToRef.current = gsap.quickTo(floatThumbRef.current, 'y', {
          duration: 0.35,
          ease: 'power3.out',
        });
      }
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch] }
  );

  const handleTitleEnter = (item: ProgrammeItem, e: React.MouseEvent) => {
    if (isTouch || prefersReducedMotion || !floatThumbRef.current) return;
    setHoveredThumb({ src: item.thumbSrc, alt: item.thumbAlt });
    xToRef.current?.(e.clientX + 24);
    yToRef.current?.(e.clientY - 80);
    gsap.to(floatThumbRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.28,
      ease: 'power3.out',
    });
  };

  const handleTitleMove = (e: React.MouseEvent) => {
    if (isTouch || prefersReducedMotion || !floatThumbRef.current) return;
    xToRef.current?.(e.clientX + 24);
    yToRef.current?.(e.clientY - 80);
  };

  const handleTitleLeave = () => {
    if (!floatThumbRef.current) return;
    gsap.to(floatThumbRef.current, {
      opacity: 0,
      scale: 0.92,
      duration: 0.22,
      ease: 'power2.out',
    });
  };

  return (
    <div ref={scopeRef} className="relative flex flex-col">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <article key={item.titleLine1} className="prog-block relative py-gutter-xl">
            <div
              aria-hidden="true"
              className="prog-line absolute top-0 left-0 right-0 h-[1px] bg-divider origin-left"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
              {/* Left Small Subtitle / Index */}
              <div className="prog-stagger lg:col-span-4">
                <span className="font-mono text-mono-sm text-navy">0{idx + 1}</span>
                <p className="font-label text-label-sm uppercase text-headline-muted mt-1">
                  {item.subtitle}
                </p>
              </div>

              {/* Right Column: Two-Tone Title + Paragraph + Lime Button */}
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div
                  onMouseEnter={(e) => handleTitleEnter(item, e)}
                  onMouseMove={handleTitleMove}
                  onMouseLeave={handleTitleLeave}
                  className="prog-stagger cursor-default"
                >
                  <h3 className="font-display text-display-md font-light">
                    <span className="text-light-on-surface block">{item.titleLine1}</span>
                    <span className="text-headline-muted block">{item.titleLine2}</span>
                  </h3>
                </div>

                <p className="prog-stagger font-body text-body-lg text-body-grey max-w-xl">
                  {item.description}
                </p>

                {isOpen && (
                  <ul className="border-l-2 border-lime pl-4 py-1 flex flex-col gap-2 text-body-md text-light-on-surface">
                    {item.details.map((bullet, bIdx) => (
                      <li key={bIdx} className="font-body">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="prog-stagger flex flex-wrap items-center gap-gutter-sm pt-1">
                  {item.to ? (
                    <Button to={item.to} variant="primary">
                      More Details
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      {isOpen ? 'Hide Details' : 'More Details'}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}

      {/* Floating Desktop Thumbnail on Title Hover */}
      {!isTouch && !prefersReducedMotion && (
        <div
          ref={floatThumbRef}
          aria-hidden="true"
          style={{ opacity: 0, transform: 'scale(0.92)' }}
          className="fixed top-0 left-0 z-30 pointer-events-none w-56 h-36 rounded-sm overflow-hidden shadow-2xl border border-divider bg-navy"
        >
          {hoveredThumb && (
            <img
              src={hoveredThumb.src}
              alt={hoveredThumb.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      )}
    </div>
  );
};
