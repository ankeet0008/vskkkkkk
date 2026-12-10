import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface CommitmentItem {
  title: string;
  description: string;
  img: string;
  alt: string;
  to: string;
}

interface CommitmentsListProps {
  items: CommitmentItem[];
}

export const CommitmentsList: React.FC<CommitmentsListProps> = ({ items }) => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const photoWrapRef = useRef<HTMLDivElement | null>(null);
  const photoImgRef = useRef<HTMLImageElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  // Animate photo bottom clip-path wipe + scale when activeIdx changes
  useGSAP(
    () => {
      const wrap = photoWrapRef.current;
      const img = photoImgRef.current;
      if (!wrap || !img || prefersReducedMotion) return;

      gsap.fromTo(
        wrap,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out' }
      );
      gsap.fromTo(
        img,
        { scale: 1.1 },
        { scale: 1, duration: 0.75, ease: 'expo.out' }
      );
    },
    { scope: scopeRef, dependencies: [activeIdx, prefersReducedMotion] }
  );

  // On touch devices, auto-advance active commitment on scroll
  useGSAP(
    () => {
      if (!isTouch || !scopeRef.current) return;
      const rows = scopeRef.current.querySelectorAll<HTMLElement>('.commitment-row');
      const triggers: ScrollTrigger[] = [];
      rows.forEach((row, idx) => {
        triggers.push(
          ScrollTrigger.create({
            trigger: row,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          })
        );
      });
      return () => triggers.forEach((t) => t.kill());
    },
    { scope: scopeRef, dependencies: [isTouch, items.length] }
  );

  const currentItem = items[activeIdx] || items[0];

  return (
    <div ref={scopeRef} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Left: 5 Large Titles */}
      <div className="lg:col-span-7 flex flex-col border-t border-divider">
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={item.title}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              className="commitment-row border-b border-divider py-6 transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-expanded={isActive}
                className="w-full text-left cursor-pointer group focus:outline-none"
              >
                <div
                  className={`flex items-baseline gap-4 transition-all duration-300 ${
                    isActive
                      ? 'translate-x-4 opacity-100 text-light-on-surface'
                      : 'translate-x-0 opacity-40 hover:opacity-80 text-light-on-surface'
                  }`}
                >
                  <span className="font-mono text-mono-sm text-navy">0{idx + 1}</span>
                  <h3 className="font-display text-display-md font-light">{item.title}</h3>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isActive ? 'max-h-48 opacity-100 mt-4 pl-12' : 'max-h-0 opacity-0 pl-12'
                }`}
              >
                <p className="font-body text-body-lg text-body-grey max-w-lg mb-3">
                  {item.description}
                </p>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-2 font-label text-label-md text-navy hover:text-saffron transition-colors"
                >
                  <span>More Information</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: Tall Portrait Image */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <div
          ref={photoWrapRef}
          className="relative aspect-[4/5] rounded-md overflow-hidden bg-navy"
        >
          <img
            ref={photoImgRef}
            key={currentItem.img}
            src={currentItem.img}
            alt={currentItem.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-on-navy">
            <span className="font-label text-label-sm uppercase text-lime">
              0{activeIdx + 1} · {currentItem.title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
