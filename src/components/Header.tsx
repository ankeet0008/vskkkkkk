import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { IMAGES } from '../data/schoolData';
import { useSmoothScroll } from './SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Button } from './Button';

type MegaKey = 'what-we-do' | 'about-us' | 'insights';

const MEGA_DATA: Record<
  MegaKey,
  {
    img: string;
    alt: string;
    links: { label: string; to: string }[];
  }
> = {
  'what-we-do': {
    img: IMAGES.megaMenuCampus,
    alt: 'Vivekananda ShikyaKendra Campus in Kuruda',
    links: [
      { label: 'Learning & Classes', to: '/learning' },
      { label: 'Health & Wellbeing', to: '/health' },
      { label: 'Skills & Activities', to: '/activities' },
      { label: 'Safety & Preparedness', to: '/safety' },
      { label: 'Heritage & Values', to: '/heritage' },
    ],
  },
  'about-us': {
    img: IMAGES.founderPortrait,
    alt: 'Founder Sri Rabindra Nath Mohanty at Vivekananda ShikyaKendra',
    links: [
      { label: 'Our Story', to: '/about' },
      { label: 'Leadership', to: '/leadership' },
      { label: 'Our Partners', to: '/partners' },
      { label: 'Our Impact', to: '/impact' },
      { label: 'Admissions 2026', to: '/admissions' },
    ],
  },
  insights: {
    img: IMAGES.featuredAnnualDay,
    alt: 'Annual Day celebrations at Vivekananda ShikyaKendra',
    links: [
      { label: 'Resources & Forms', to: '/resources' },
      { label: 'Insights & Events', to: '/insights' },
      { label: 'Annual Day Story', to: '/insights/annual-day-odia-folk-traditions' },
      { label: 'Science Exhibition', to: '/insights/annual-science-exhibition-2026' },
      { label: 'Contact Campus', to: '/contact' },
    ],
  },
};

const NavLinkUnderline: React.FC<{
  to: string;
  label: string;
  active: boolean;
}> = ({ to, label, active }) => {
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const onEnter = () => {
    if (prefersReducedMotion || !lineRef.current) return;
    gsap.killTweensOf(lineRef.current);
    gsap.set(lineRef.current, { transformOrigin: 'left center' });
    gsap.to(lineRef.current, { scaleX: 1, duration: 0.3, ease: 'power3.out' });
  };

  const onLeave = () => {
    if (prefersReducedMotion || !lineRef.current) return;
    gsap.killTweensOf(lineRef.current);
    gsap.set(lineRef.current, { transformOrigin: 'right center' });
    gsap.to(lineRef.current, { scaleX: 0, duration: 0.25, ease: 'power3.out' });
  };

  return (
    <Link
      to={to}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`relative font-label text-label-md py-2 whitespace-nowrap shrink-0 transition-colors ${
        active ? 'text-navy' : 'text-light-on-surface hover:text-navy'
      }`}
    >
      <span>{label}</span>
      <span
        ref={lineRef}
        aria-hidden="true"
        className={`absolute left-0 right-0 bottom-1 h-[1px] bg-navy origin-left ${
          active ? 'scale-x-100 bg-lime h-[2px]' : 'scale-x-0'
        }`}
      />
    </Link>
  );
};

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();

  const headerRef = useRef<HTMLElement | null>(null);
  const megaPanelRef = useRef<HTMLDivElement | null>(null);
  const megaImageRef = useRef<HTMLImageElement | null>(null);
  const megaLinksWrapRef = useRef<HTMLDivElement | null>(null);

  const [activeMenu, setActiveMenu] = useState<MegaKey | null>(null);
  const [renderedMenu, setRenderedMenu] = useState<MegaKey | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isClosingMegaRef = useRef(false);
  const prevRenderedMenuRef = useRef<MegaKey | null>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [pathname]);

  // Lock Lenis scroll when MegaMenu or Mobile drawer is open
  useEffect(() => {
    if (renderedMenu) {
      lockScroll('mega-menu');
    } else {
      unlockScroll('mega-menu');
    }
    return () => unlockScroll('mega-menu');
  }, [renderedMenu, lockScroll, unlockScroll]);

  useEffect(() => {
    if (mobileOpen) {
      lockScroll('mobile-menu');
    } else {
      unlockScroll('mobile-menu');
    }
    return () => unlockScroll('mobile-menu');
  }, [mobileOpen, lockScroll, unlockScroll]);

  // Esc key & outside click handler for Mega Menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (!activeMenu) return;
      const target = e.target as Node;
      if (headerRef.current && !headerRef.current.contains(target)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, [activeMenu]);

  // Hide header on scroll down, show on scroll up (always visible at top)
  useGSAP(
    () => {
      const headerEl = headerRef.current;
      if (!headerEl) return;

      if (prefersReducedMotion) {
        gsap.set(headerEl, { yPercent: 0 });
        return;
      }

      let hidden = false;
      const trigger = ScrollTrigger.create({
        id: 'persistent-header-scroll',
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          if (activeMenu || mobileOpen || y <= 40) {
            if (hidden) {
              hidden = false;
              gsap.to(headerEl, { yPercent: 0, duration: 0.4, ease: 'power3.out' });
            }
            return;
          }
          if (self.direction === 1 && !hidden) {
            hidden = true;
            gsap.to(headerEl, { yPercent: -100, duration: 0.4, ease: 'power3.out' });
          } else if (self.direction === -1 && hidden) {
            hidden = false;
            gsap.to(headerEl, { yPercent: 0, duration: 0.4, ease: 'power3.out' });
          }
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: headerRef, dependencies: [prefersReducedMotion, activeMenu, mobileOpen] }
  );

  // Manage Mega Menu mount, open, group switch, and 0.5s reverse close animations
  useEffect(() => {
    if (activeMenu) {
      isClosingMegaRef.current = false;
      setRenderedMenu(activeMenu);
    } else if (renderedMenu && !isClosingMegaRef.current) {
      if (prefersReducedMotion || !megaPanelRef.current) {
        setRenderedMenu(null);
        prevRenderedMenuRef.current = null;
        return;
      }
      isClosingMegaRef.current = true;
      const panel = megaPanelRef.current;
      const linkInners = panel.querySelectorAll('.mega-link-inner');

      const tl = gsap.timeline({
        onComplete: () => {
          isClosingMegaRef.current = false;
          setRenderedMenu(null);
          prevRenderedMenuRef.current = null;
        },
      });

      tl.to(linkInners, {
        yPercent: 100,
        opacity: 0,
        duration: 0.25,
        stagger: 0.03,
        ease: 'power2.in',
      }).to(
        panel,
        {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.5,
          ease: 'expo.inOut',
        },
        '-=0.12'
      );
    }
  }, [activeMenu, renderedMenu, prefersReducedMotion]);

  // Animate Mega Menu entrance or group switch
  useGSAP(
    () => {
      if (!renderedMenu || !megaPanelRef.current) return;
      const panel = megaPanelRef.current;
      const linkInners = panel.querySelectorAll('.mega-link-inner');
      const img = megaImageRef.current;

      if (prefersReducedMotion) {
        gsap.set(panel, { clipPath: 'inset(0 0 0% 0)' });
        gsap.set(linkInners, { yPercent: 0, opacity: 1 });
        if (img) gsap.set(img, { opacity: 1, scale: 1 });
        prevRenderedMenuRef.current = renderedMenu;
        return;
      }

      const isSwitch =
        prevRenderedMenuRef.current !== null && prevRenderedMenuRef.current !== renderedMenu;

      if (!isSwitch) {
        gsap.set(panel, { clipPath: 'inset(0 0 100% 0)' });
        gsap.to(panel, {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.7,
          ease: 'expo.out',
        });

        if (img) {
          gsap.fromTo(
            img,
            { opacity: 0, scale: 1.08 },
            { opacity: 1, scale: 1, duration: 0.75, ease: 'expo.out', delay: 0.08 }
          );
        }

        gsap.fromTo(
          linkInners,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: 'expo.out',
            delay: 0.14,
          }
        );
      } else {
        if (img) {
          gsap.fromTo(
            img,
            { opacity: 0, scale: 1.04 },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }
          );
        }

        gsap.fromTo(
          linkInners,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'expo.out',
          }
        );
      }

      prevRenderedMenuRef.current = renderedMenu;
    },
    { scope: headerRef, dependencies: [renderedMenu, prefersReducedMotion] }
  );

  const toggleMegaMenu = (key: MegaKey) => {
    setHoveredIndex(null);
    setActiveMenu((prev) => (prev === key ? null : key));
  };

  const isWhatWeDoActive = ['/learning', '/health', '/activities', '/safety', '/heritage'].includes(
    pathname
  );
  const isAboutActive = ['/about', '/leadership', '/partners'].includes(pathname);
  const isInsightsActive = pathname.startsWith('/insights') || pathname === '/resources';
  const isImpactActive = pathname === '/impact';
  const isContactActive = pathname === '/contact';

  const currentMega = renderedMenu ? MEGA_DATA[renderedMenu] : null;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-light-surface border-b border-divider">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-gutter-lg">
        {/* School Logo Extreme Left */}
        <Link to="/" className="flex items-center gap-gutter-sm shrink-0">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
            <rect width="36" height="36" rx="4" fill="#0B1440" />
            <path d="M18 7L26 14.5L18 22L10 14.5L18 7Z" stroke="#C8F56A" strokeWidth="2" />
            <circle cx="18" cy="25.5" r="2.5" fill="#E87722" />
          </svg>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-navy leading-none">Vivekananda</span>
            <span className="font-label text-label-sm uppercase text-body-grey">ShikyaKendra</span>
          </div>
        </Link>

        {/* Centre-Right Nav + Extreme Right CTA */}
        <div className="flex items-center gap-gutter-xl shrink-0">
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
            {(
              [
                { key: 'what-we-do', label: 'What We Do', active: isWhatWeDoActive },
                { key: 'about-us', label: 'About Us', active: isAboutActive },
                { key: 'insights', label: 'Insight & Resources', active: isInsightsActive },
              ] as { key: MegaKey; label: string; active: boolean }[]
            ).map((item) => {
              const isOpen = activeMenu === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleMegaMenu(item.key)}
                  aria-expanded={isOpen}
                  className={`group relative inline-flex items-center gap-2 font-label text-label-md py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    item.active || isOpen
                      ? 'text-navy'
                      : 'text-light-on-surface hover:text-navy'
                  }`}
                >
                  <span>{item.label}</span>
                  {/* Tiny Triangle Flipping 180deg */}
                  <svg
                    width="8"
                    height="6"
                    viewBox="0 0 8 6"
                    fill="currentColor"
                    aria-hidden="true"
                    className={`transition-transform duration-250 ease-out ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  >
                    <path d="M4 6L0 0H8L4 6Z" />
                  </svg>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-1 h-[1px] bg-navy origin-left transition-transform duration-300 ease-out ${
                      item.active || isOpen
                        ? 'scale-x-100 bg-lime h-[2px]'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}

            <NavLinkUnderline to="/impact" label="Impact" active={isImpactActive} />
            <NavLinkUnderline to="/contact" label="Contact" active={isContactActive} />
          </nav>

          {/* Extreme Right Controls */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <Button to="/admissions" variant="primary" className="!py-2.5 lg:!py-3">
              Get Involved
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-divider rounded-sm text-navy hover:border-navy cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Desktop Mega Menu Overlay */}
      {currentMega && (
        <div
          ref={megaPanelRef}
          role="dialog"
          aria-label="Site navigation menu"
          className="hidden lg:block absolute left-0 right-0 top-full bg-light-surface border-t border-b border-divider shadow-2xl z-50"
        >
          <div className="max-w-[1440px] mx-auto px-page-margin-desktop py-gutter-xl">
            <div className="flex items-stretch gap-gutter-xl">
              {/* Left 420x460 Portrait Photo */}
              <div className="w-[420px] h-[460px] shrink-0 overflow-hidden rounded-sm bg-light-surface-container">
                <img
                  ref={megaImageRef}
                  key={renderedMenu}
                  src={currentMega.img}
                  alt={currentMega.alt}
                  referrerPolicy="no-referrer"
                  className="w-[420px] h-[460px] object-cover will-change-transform"
                />
              </div>

              {/* Right Huge Light-Weight Links + Bottom Bar */}
              <div className="flex-1 flex flex-col justify-between min-h-[460px]">
                <div className="flex items-start justify-between gap-6">
                  <div
                    ref={megaLinksWrapRef}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="flex flex-col gap-3"
                  >
                    {currentMega.links.map((item, idx) => {
                      const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;
                      const isHovered = hoveredIndex === idx;
                      return (
                        <div key={item.to} className="overflow-hidden">
                          <Link
                            to={item.to}
                            onClick={() => setActiveMenu(null)}
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onFocus={() => setHoveredIndex(idx)}
                            onBlur={() => setHoveredIndex(null)}
                            className={`mega-link-inner inline-flex items-center gap-4 font-display font-light text-[40px] xl:text-[56px] leading-[1.08] tracking-[-0.025em] text-light-on-surface transition-opacity duration-200 ${
                              isDimmed ? 'opacity-40' : 'opacity-100'
                            }`}
                          >
                            <span>{item.label}</span>
                            <span
                              aria-hidden="true"
                              className={`inline-block w-3.5 h-3.5 bg-light-on-surface transition-transform duration-200 ease-out ${
                                isHovered ? 'scale-100' : 'scale-0'
                              }`}
                            />
                          </Link>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveMenu(null)}
                    aria-label="Close menu"
                    className="inline-flex items-center justify-center w-10 h-10 border border-divider rounded-sm text-navy hover:border-navy cursor-pointer shrink-0"
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                {/* Bottom Bar: Social Icons Left, Tagline Right */}
                <div className="border-t border-divider pt-gutter-lg flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4 text-navy">
                    <Link
                      to="/contact"
                      aria-label="Facebook"
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase hover:text-body-grey transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13V9.5c0-.3.2-.5.5-.5z" />
                      </svg>
                      <span>Facebook</span>
                    </Link>
                    <Link
                      to="/contact"
                      aria-label="Instagram"
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase hover:text-body-grey transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                      </svg>
                      <span>Instagram</span>
                    </Link>
                    <Link
                      to="/contact"
                      aria-label="YouTube"
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase hover:text-body-grey transition-colors"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M21.6 7.2a2.7 2.7 0 00-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 00-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 001.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 001.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2L10 15.2z" />
                      </svg>
                      <span>YouTube</span>
                    </Link>
                  </div>
                  <p className="font-body text-body-md text-body-grey">
                    Nurturing fearless minds. One child, one classroom, one dream at a time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-divider bg-light-surface max-h-[calc(100vh-5rem)] overflow-y-auto px-page-margin-mobile py-gutter-lg">
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-headline-muted">What We Do</span>
              <Link to="/learning" className="font-headline text-title-lg text-light-on-surface py-1">
                Learning &amp; Classes
              </Link>
              <Link to="/health" className="font-headline text-title-lg text-light-on-surface py-1">
                Health &amp; Wellbeing
              </Link>
              <Link to="/activities" className="font-headline text-title-lg text-light-on-surface py-1">
                Skills &amp; Activities
              </Link>
              <Link to="/safety" className="font-headline text-title-lg text-light-on-surface py-1">
                Safety &amp; Preparedness
              </Link>
              <Link to="/heritage" className="font-headline text-title-lg text-light-on-surface py-1">
                Heritage &amp; Values
              </Link>
            </div>

            <div className="border-t border-divider pt-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-headline-muted">About Us</span>
              <Link to="/about" className="font-headline text-title-lg text-light-on-surface py-1">
                Our Story
              </Link>
              <Link to="/leadership" className="font-headline text-title-lg text-light-on-surface py-1">
                Leadership
              </Link>
              <Link to="/partners" className="font-headline text-title-lg text-light-on-surface py-1">
                Our Partners
              </Link>
            </div>

            <div className="border-t border-divider pt-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-headline-muted">Explore</span>
              <Link to="/insights" className="font-headline text-title-lg text-light-on-surface py-1">
                Insights &amp; Events
              </Link>
              <Link to="/resources" className="font-headline text-title-lg text-light-on-surface py-1">
                Resources &amp; Circulars
              </Link>
              <Link to="/impact" className="font-headline text-title-lg text-light-on-surface py-1">
                Impact
              </Link>
              <Link to="/contact" className="font-headline text-title-lg text-light-on-surface py-1">
                Contact
              </Link>
              <Link to="/admissions" className="font-headline text-title-lg text-navy py-1">
                Admissions &amp; Get Involved
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
