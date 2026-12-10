import React, { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  footnote?: string;
}

interface StatsGridProps {
  stats: StatItem[];
  columnsClassName?: string;
  dark?: boolean;
}

export const StatsGrid: React.FC<StatsGridProps> = ({
  stats,
  columnsClassName = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  dark = false,
}) => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const cards = Array.from(root.querySelectorAll<HTMLElement>('.stat-card'));
      if (!cards.length) return;

      if (prefersReducedMotion) {
        cards.forEach((card) => {
          const numEl = card.querySelector<HTMLElement>('.stat-number');
          const targetVal = Number(card.dataset.target || '0');
          if (numEl) numEl.textContent = targetVal.toLocaleString('en-IN');
          const cap = card.querySelector<HTMLElement>('.stat-caption');
          const line = card.querySelector<HTMLElement>('.stat-divider');
          if (cap) gsap.set(cap, { y: 0, opacity: 1 });
          if (line) gsap.set(line, { scaleX: 1 });
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
      });

      cards.forEach((card, idx) => {
        const numEl = card.querySelector<HTMLElement>('.stat-number');
        const cap = card.querySelector<HTMLElement>('.stat-caption');
        const line = card.querySelector<HTMLElement>('.stat-divider');
        const targetVal = Number(card.dataset.target || '0');
        const counter = { val: 0 };
        const offset = idx * 0.15;

        if (line) {
          tl.fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.75, ease: 'power3.out' },
            offset
          );
        }

        if (numEl) {
          tl.to(
            counter,
            {
              val: targetVal,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                numEl.textContent = Math.round(counter.val).toLocaleString('en-IN');
              },
            },
            offset
          );
        }

        if (cap) {
          tl.fromTo(
            cap,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
            offset + 0.3
          );
        }
      });
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, stats] }
  );

  return (
    <div ref={scopeRef} className={`grid ${columnsClassName} gap-x-gutter-xl gap-y-gutter-xl`}>
      {stats.map((item) => (
        <div
          key={item.label}
          data-target={item.value}
          className="stat-card pt-gutter-md relative"
        >
          <div
            aria-hidden="true"
            className={`stat-divider absolute top-0 left-0 right-0 h-[1px] origin-left ${
              dark ? 'bg-dark-outline-variant' : 'bg-divider'
            }`}
          />
          <div
            className={`font-stat text-stat-xl tabular-nums flex items-baseline ${
              dark ? 'text-on-navy' : 'text-navy'
            }`}
          >
            <span className="stat-number">
              {prefersReducedMotion ? item.value.toLocaleString('en-IN') : '0'}
            </span>
            {item.suffix && (
              <span className={dark ? 'text-lime' : 'text-headline-muted'}>{item.suffix}</span>
            )}
          </div>
          <div className="stat-caption mt-2">
            <p
              className={`font-body text-body-md ${
                dark ? 'text-dark-on-surface-variant' : 'text-body-grey'
              }`}
            >
              {item.label}
            </p>
            {item.footnote && (
              <span
                className={`font-mono text-mono-sm mt-1 block ${
                  dark ? 'text-dark-on-surface-variant/75' : 'text-headline-muted'
                }`}
              >
                {item.footnote}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
