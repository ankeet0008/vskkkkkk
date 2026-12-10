import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      items.forEach((_, idx) => {
        const panel = panelRefs.current[idx];
        const content = contentRefs.current[idx];
        if (!panel || !content) return;
        const isOpen = idx === openIndex;

        if (prefersReducedMotion) {
          gsap.set(panel, { height: isOpen ? 'auto' : 0 });
          gsap.set(content, { opacity: isOpen ? 1 : 0 });
          return;
        }

        if (isOpen) {
          gsap.to(panel, {
            height: 'auto',
            duration: 0.5,
            ease: 'power3.inOut',
          });
          gsap.to(content, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            delay: 0.1,
            ease: 'power3.out',
          });
        } else {
          gsap.to(content, {
            opacity: 0,
            y: -4,
            duration: 0.25,
            ease: 'power2.in',
          });
          gsap.to(panel, {
            height: 0,
            duration: 0.45,
            ease: 'power3.inOut',
          });
        }
      });
    },
    { scope: scopeRef, dependencies: [openIndex, prefersReducedMotion, items.length] }
  );

  return (
    <div ref={scopeRef} className="border-t border-divider">
      {items.map((item, idx) => {
        const isOpen = idx === openIndex;
        const panelId = `accordion-panel-${idx}`;
        const headerId = `accordion-header-${idx}`;
        return (
          <div key={item.question} className="border-b border-divider">
            <h3>
              <button
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-gutter-lg flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-navy"
              >
                <span className="font-headline text-title-lg text-light-on-surface group-hover:text-navy transition-colors">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-2xl text-navy shrink-0 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  add
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              style={{ height: idx === 0 ? 'auto' : 0 }}
              className="overflow-hidden"
            >
              <div
                ref={(el) => {
                  contentRefs.current[idx] = el;
                }}
                className="pb-gutter-lg pr-8"
              >
                <p className="font-body text-body-lg text-body-grey max-w-2xl">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
