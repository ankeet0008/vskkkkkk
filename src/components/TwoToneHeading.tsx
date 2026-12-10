import React, { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TwoToneHeadingProps {
  sectionLabel?: string;
  line1: string;
  line2: string;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'display-lg' | 'display-md' | 'headline-lg';
  className?: string;
  dark?: boolean;
}

export const TwoToneHeading: React.FC<TwoToneHeadingProps> = ({
  sectionLabel,
  line1,
  line2,
  as: Tag = 'h2',
  size = 'display-md',
  className = '',
  dark = false,
}) => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const squareRef = useRef<HTMLSpanElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      if (prefersReducedMotion) {
        if (squareRef.current) gsap.set(squareRef.current, { scale: 1 });
        if (line1Ref.current) gsap.set(line1Ref.current, { yPercent: 0, opacity: 1 });
        if (line2Ref.current) gsap.set(line2Ref.current, { yPercent: 0, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 85%',
          once: true,
        },
      });

      if (squareRef.current) {
        tl.fromTo(
          squareRef.current,
          { scale: 0 },
          { scale: 1, duration: 0.35, ease: 'back.out(1.8)' }
        );
      }

      if (line1Ref.current) {
        tl.fromTo(
          line1Ref.current,
          { yPercent: 110 },
          { yPercent: 0, duration: 1, ease: 'expo.out' },
          squareRef.current ? '-=0.15' : 0
        );
      }

      if (line2Ref.current) {
        tl.fromTo(
          line2Ref.current,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out' },
          '<' + '0.15'
        );
      }
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, line1, line2] }
  );

  const sizeClass =
    size === 'display-lg'
      ? 'font-display text-display-lg font-light'
      : size === 'headline-lg'
        ? 'font-headline text-headline-lg font-light'
        : 'font-display text-display-md font-light';

  return (
    <div ref={scopeRef} className={className}>
      {sectionLabel && (
        <div className="flex items-center gap-2.5 mb-gutter-md">
          <span
            ref={squareRef}
            aria-hidden="true"
            className={`w-2 h-2 inline-block origin-center ${dark ? 'bg-lime' : 'bg-light-on-surface'}`}
          />
          <span
            className={`font-label text-label-sm uppercase ${
              dark ? 'text-dark-on-surface-variant' : 'text-body-grey'
            }`}
          >
            {sectionLabel}
          </span>
        </div>
      )}

      <Tag className={sizeClass}>
        <span className="block overflow-hidden">
          <span
            ref={line1Ref}
            className={`block will-change-transform ${
              dark ? 'text-on-navy' : 'text-light-on-surface'
            }`}
          >
            {line1}
          </span>
        </span>
        <span className="block overflow-hidden">
          <span
            ref={line2Ref}
            className={`block will-change-transform ${
              dark ? 'text-dark-on-surface-variant/75' : 'text-headline-muted'
            }`}
          >
            {line2}
          </span>
        </span>
      </Tag>
    </div>
  );
};
