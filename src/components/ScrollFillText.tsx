import React, { useMemo, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ScrollFillTextProps {
  text: string;
  className?: string;
  as?: 'p' | 'h2' | 'blockquote';
  startColor?: string;
  endColor?: string;
}

export const ScrollFillText: React.FC<ScrollFillTextProps> = ({
  text,
  className = 'font-headline text-headline-lg',
  as: Tag = 'p',
  startColor = '#C4C4C4',
  endColor = '#111318',
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const wordEls = container.querySelectorAll('.scroll-fill-word');
      if (!wordEls.length) return;

      if (prefersReducedMotion) {
        gsap.set(wordEls, { color: endColor });
        return;
      }

      gsap.fromTo(
        wordEls,
        { color: startColor },
        {
          color: endColor,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            end: 'bottom 40%',
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, text, startColor, endColor] }
  );

  return (
    <div ref={(el) => { containerRef.current = el; }}>
      <Tag aria-label={text} className={className}>
        {words.map((word, index) => (
          <React.Fragment key={index}>
            <span
              aria-hidden="true"
              className="scroll-fill-word inline-block"
              style={{ color: prefersReducedMotion ? endColor : startColor }}
            >
              {word}
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </Tag>
    </div>
  );
};
