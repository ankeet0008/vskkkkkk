import React, { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  img: string;
  bio: string;
  qualifications?: string;
}

interface TeamGridProps {
  members: TeamMember[];
}

export const TeamGrid: React.FC<TeamGridProps> = ({ members }) => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<TeamMember | null>(null);

  const { lockScroll, unlockScroll } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Staggered clip-path reveal from bottom in rows
  useGSAP(
    () => {
      if (prefersReducedMotion || !scopeRef.current) return;
      const cards = scopeRef.current.querySelectorAll('.team-card-mask');
      gsap.fromTo(
        cards,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion] }
  );

  // Lock Lenis scroll when drawer is open & close on Esc
  useEffect(() => {
    if (selected) {
      lockScroll('team-drawer');
    } else {
      unlockScroll('team-drawer');
    }
    return () => unlockScroll('team-drawer');
  }, [selected, lockScroll, unlockScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selected) {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  // Animate drawer entry
  useGSAP(
    () => {
      if (!selected || prefersReducedMotion) return;
      if (backdropRef.current) {
        gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      }
      if (drawerRef.current) {
        gsap.fromTo(
          drawerRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.55, ease: 'expo.out' }
        );
      }
    },
    { scope: scopeRef, dependencies: [selected, prefersReducedMotion] }
  );

  const closeDrawer = () => {
    if (prefersReducedMotion || !drawerRef.current || !backdropRef.current) {
      setSelected(null);
      return;
    }
    gsap.to(drawerRef.current, {
      xPercent: 100,
      duration: 0.4,
      ease: 'expo.in',
      onComplete: () => setSelected(null),
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.in',
    });
  };

  return (
    <div ref={scopeRef}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        {members.map((member) => (
          <article key={member.name} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setSelected(member)}
              aria-label={`Read full biography for ${member.name}`}
              className="team-card-mask relative aspect-[4/5] rounded-sm overflow-hidden bg-navy text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <img
                src={member.img}
                alt={member.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.06]"
              />
              {/* Dark Gradient Fade on Hover */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent opacity-45 group-hover:opacity-90 transition-opacity duration-500"
              />

              {/* Bottom-Left + Button rotating 90deg and turning lime */}
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-4 w-11 h-11 rounded-sm bg-light-surface text-navy flex items-center justify-center transition-all duration-300 group-hover:bg-lime group-hover:text-on-lime group-hover:rotate-90"
              >
                <span className="material-symbols-outlined text-xl">add</span>
              </span>
            </button>

            <div className="pt-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-navy">{member.experience}</span>
              <h3 className="font-headline text-title-lg text-light-on-surface mt-1">
                {member.name}
              </h3>
              <p className="font-label text-label-sm uppercase text-headline-muted">{member.role}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Right Side Drawer with Full Bio */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            ref={backdropRef}
            onClick={closeDrawer}
            aria-hidden="true"
            className="fixed inset-0 bg-black/50"
          />

          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-drawer-name"
            className="relative z-10 w-full max-w-lg bg-light-surface h-full overflow-y-auto p-gutter-xl shadow-2xl flex flex-col justify-between gap-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-divider pb-gutter-md">
                <span className="font-label text-label-sm uppercase text-navy">
                  Faculty &amp; Leadership Profile
                </span>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close biography drawer"
                  className="w-10 h-10 border border-divider rounded-sm inline-flex items-center justify-center text-navy hover:border-navy cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="aspect-[4/4] rounded-sm overflow-hidden bg-navy">
                <img
                  src={selected.img}
                  alt={selected.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="font-mono text-mono-sm text-navy">{selected.experience}</span>
                <h2
                  id="team-drawer-name"
                  className="font-display text-display-md text-light-on-surface mt-1"
                >
                  {selected.name}
                </h2>
                <p className="font-label text-label-sm uppercase text-headline-muted mt-1">
                  {selected.role}
                </p>
              </div>

              <p className="font-body text-body-lg text-body-grey">{selected.bio}</p>

              {selected.qualifications && (
                <div className="border-t border-divider pt-gutter-md">
                  <span className="font-label text-label-sm uppercase text-headline-muted block mb-1">
                    Background
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {selected.qualifications}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={closeDrawer}
              className="self-start px-5 py-2.5 border border-navy text-navy hover:bg-navy hover:text-on-navy rounded-sm font-label text-label-md transition-colors cursor-pointer"
            >
              Close Profile
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
