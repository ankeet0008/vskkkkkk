import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface ValueEntry {
  title: string;
  description: string;
  sanskrit?: string;
}

export const SCHOOL_VALUES: ValueEntry[] = [
  {
    title: 'Fearlessness (Abhaya)',
    sanskrit: 'अभय',
    description:
      'Every student learns to ask questions freely, step onto a stage with poise, and face new challenges without hesitation.',
  },
  {
    title: 'Curiosity & Enquiry',
    sanskrit: 'जिज्ञासा',
    description:
      'Rooted in hands-on science experiments, local nature walks, and active questioning rather than silent rote memorisation.',
  },
  {
    title: 'Integrity & Truth',
    sanskrit: 'सत्य',
    description:
      'Daily reflection encourages children to speak honestly, honour promises to classmates, and care for shared school property.',
  },
  {
    title: 'Service (Seva)',
    sanskrit: 'सेवा',
    description:
      'Compassion grows through helping younger Balvatika peers, tending the kitchen garden, and keeping Kuruda’s campus clean.',
  },
  {
    title: 'Self-Reliance',
    sanskrit: 'आत्मनिर्भरता',
    description:
      'Practical skills in sewing, clay craft, basic computing, and teamwork cultivate dignity of labour and quiet independence.',
  },
  {
    title: 'Cultural Roots',
    sanskrit: 'संस्कृति',
    description:
      'Deep pride in Odia literature, Sanskrit shlokas, and classical arts connects heritage effortlessly with modern classrooms.',
  },
  {
    title: 'Joyful Discipline',
    sanskrit: 'अनुशासन',
    description:
      'Consistent morning yoga, shared lunch prayer, and respectful listening create calm rhythm without fear or harshness.',
  },
  {
    title: 'Community Kinship',
    sanskrit: 'एकता',
    description:
      'Teachers, parents, grandparents, and neighbours stand side by side so every rural child feels known and supported.',
  },
];

interface ValuesSectionProps {
  values?: ValueEntry[];
}

export const ValuesSection: React.FC<ValuesSectionProps> = ({ values = SCHOOL_VALUES }) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      if (prefersReducedMotion || isTouch || window.innerWidth < 1024) {
        triggerRef.current = null;
        return;
      }

      const st = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: `+=${values.length * 220}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            values.length - 1,
            Math.max(0, Math.floor(self.progress * values.length))
          );
          setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
        },
      });

      triggerRef.current = st;

      return () => {
        st.kill();
        triggerRef.current = null;
      };
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch, values.length] }
  );

  const jumpToValue = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (!st) return;
    const targetProgress = (idx + 0.15) / values.length;
    const scrollTarget = st.start + targetProgress * (st.end - st.start);
    scrollTo(scrollTarget, { duration: 0.7 });
  };

  return (
    <section
      ref={scopeRef}
      className="bg-navy text-on-navy min-h-screen flex items-center py-section-lg"
    >
      <div className="max-w-[1440px] w-full mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left "Guided by" */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-gutter-md">
              <span className="w-2 h-2 bg-lime inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-lime">Core Values</span>
            </div>
            <h2 className="font-display text-display-md text-on-navy">Guided by</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-md max-w-xs">
              Eight living principles inspired by Swami Vivekananda’s vision of character-building education.
            </p>
            <div className="mt-gutter-lg font-mono text-mono-sm text-lime tabular-nums">
              0{activeIndex + 1} / 0{values.length}
            </div>
          </div>

          {/* Right List of 8 Values */}
          <div className="lg:col-span-8 flex flex-col border-t border-dark-outline-variant">
            {values.map((val, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={val.title}
                  type="button"
                  onClick={() => jumpToValue(idx)}
                  aria-expanded={isActive}
                  className="text-left border-b border-dark-outline-variant py-4 lg:py-5 transition-all duration-300 cursor-pointer group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                    <div className="md:col-span-6 flex items-baseline gap-4">
                      <span
                        className={`font-mono text-mono-sm transition-colors ${
                          isActive ? 'text-lime' : 'text-dark-on-surface-variant/50'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className={`font-display transition-all duration-300 ${
                          isActive
                            ? 'text-2xl lg:text-[2rem] text-on-navy font-normal'
                            : 'text-base lg:text-lg text-dark-on-surface-variant/55 group-hover:text-on-navy font-light'
                        }`}
                      >
                        {val.title}
                      </h3>
                    </div>

                    <div className="md:col-span-6">
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isActive ? 'max-h-40 opacity-100 mt-1 md:mt-0' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="font-body text-body-md text-dark-on-surface-variant">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
