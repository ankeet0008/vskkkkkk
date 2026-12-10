import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface StackedPanelItem {
  label: string;
  headlineLines: string[];
  description: string;
  imageSrc: string;
  imageAlt: string;
}

interface StackedPanelsProps {
  panels: [StackedPanelItem, StackedPanelItem];
}

export const StackedPanels: React.FC<StackedPanelsProps> = ({ panels }) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const panel1Ref = useRef<HTMLDivElement | null>(null);
  const panel1DimRef = useRef<HTMLDivElement | null>(null);
  const panel2Ref = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const stage = stageRef.current;
      const p1 = panel1Ref.current;
      const p1Dim = panel1DimRef.current;
      const p2 = panel2Ref.current;
      const prog = progressBarRef.current;
      if (!stage || !p1 || !p1Dim || !p2) return;

      const p1Lines = p1.querySelectorAll('.panel-line-inner');
      const p2Lines = p2.querySelectorAll('.panel-line-inner');

      if (prefersReducedMotion || isTouch || window.innerWidth < 768) {
        gsap.set([p1Lines, p2Lines], { yPercent: 0, opacity: 1 });
        return;
      }

      // Panel 1 lines reveal when stage enters
      gsap.fromTo(
        p1Lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.set(p2, { yPercent: 100 });
      gsap.set(p2Lines, { yPercent: 110 });

      let p2Revealed = false;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (prog) {
              gsap.set(prog, { scaleX: Math.max(0.08, p) });
            }
            if (p >= 0.45) {
              setActiveIdx(1);
              if (!p2Revealed) {
                p2Revealed = true;
                gsap.to(p2Lines, {
                  yPercent: 0,
                  duration: 0.85,
                  stagger: 0.1,
                  ease: 'expo.out',
                });
              }
            } else {
              setActiveIdx(0);
            }
          },
        },
      });

      tl.to(
        p1,
        {
          scale: 0.95,
          ease: 'none',
        },
        0
      )
        .to(
          p1Dim,
          {
            opacity: 0.55,
            ease: 'none',
          },
          0
        )
        .to(
          p2,
          {
            yPercent: 0,
            ease: 'none',
          },
          0
        );
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch] }
  );

  // Stacked fallback on small screens / touch / reduced motion
  if (prefersReducedMotion || isTouch) {
    return (
      <section ref={scopeRef} className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-md flex flex-col gap-gutter-lg">
        {panels.map((panel, idx) => (
          <div key={idx} className="relative h-[420px] md:h-[540px] rounded-md overflow-hidden bg-navy">
            <img
              src={panel.imageSrc}
              alt={panel.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 lg:bottom-12 lg:left-12 text-on-navy max-w-2xl">
              <span className="font-label text-label-sm uppercase text-lime block mb-2">{panel.label}</span>
              <h3 className="font-display text-display-md mb-3">{panel.headlineLines.join(' ')}</h3>
              <p className="font-body text-body-lg text-dark-on-surface-variant">{panel.description}</p>
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={scopeRef} className="relative w-full">
      <div
        ref={stageRef}
        className="relative w-full h-screen min-h-[600px] overflow-hidden bg-navy"
      >
        {/* Panel 1 */}
        <div
          ref={panel1Ref}
          className="absolute inset-0 w-full h-full will-change-transform origin-center"
        >
          <img
            src={panels[0].imageSrc}
            alt={panels[0].imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-navy/15" />
          <div
            ref={panel1DimRef}
            aria-hidden="true"
            className="absolute inset-0 bg-black opacity-0 pointer-events-none"
          />
          <div className="absolute bottom-14 left-6 right-6 lg:left-16 lg:bottom-20 max-w-2xl text-on-navy">
            <span className="font-label text-label-sm uppercase text-lime block mb-3">
              {panels[0].label}
            </span>
            <h3 className="font-display text-display-md mb-4">
              {panels[0].headlineLines.map((line, idx) => (
                <span key={idx} className="block overflow-hidden">
                  <span className="panel-line-inner block will-change-transform">{line}</span>
                </span>
              ))}
            </h3>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-xl">
              {panels[0].description}
            </p>
          </div>
        </div>

        {/* Panel 2 (slides over panel 1) */}
        <div
          ref={panel2Ref}
          className="hidden md:block absolute inset-0 w-full h-full will-change-transform shadow-2xl"
        >
          <img
            src={panels[1].imageSrc}
            alt={panels[1].imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-navy/15" />
          <div className="absolute bottom-14 left-6 right-6 lg:left-16 lg:bottom-20 max-w-2xl text-on-navy">
            <span className="font-label text-label-sm uppercase text-lime block mb-3">
              {panels[1].label}
            </span>
            <h3 className="font-display text-display-md mb-4">
              {panels[1].headlineLines.map((line, idx) => (
                <span key={idx} className="block overflow-hidden">
                  <span className="panel-line-inner block will-change-transform">{line}</span>
                </span>
              ))}
            </h3>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-xl">
              {panels[1].description}
            </p>
          </div>
        </div>

        {/* Bottom-Left Progress Indicator */}
        <div className="hidden md:flex absolute bottom-6 left-16 z-20 items-center gap-4 text-on-navy">
          <span className="font-mono text-mono-sm tabular-nums">
            0{activeIdx + 1} / 02
          </span>
          <div className="w-28 h-[2px] bg-white/30 overflow-hidden" aria-hidden="true">
            <div
              ref={progressBarRef}
              className="w-full h-full bg-lime origin-left scale-x-[0.08]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
