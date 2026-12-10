import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';
import { SCHOOL_INFO } from '../data/schoolData';
import { useSmoothScroll } from './SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const FooterLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const onEnter = () => {
    if (prefersReducedMotion || !lineRef.current) return;
    gsap.killTweensOf(lineRef.current);
    gsap.set(lineRef.current, { transformOrigin: 'left center' });
    gsap.to(lineRef.current, { scaleX: 1, duration: 0.28, ease: 'power3.out' });
  };

  const onLeave = () => {
    if (prefersReducedMotion || !lineRef.current) return;
    gsap.killTweensOf(lineRef.current);
    gsap.set(lineRef.current, { transformOrigin: 'right center' });
    gsap.to(lineRef.current, { scaleX: 0, duration: 0.22, ease: 'power3.out' });
  };

  return (
    <Link
      to={to}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative inline-block self-start font-body text-body-md text-dark-on-surface-variant hover:text-on-navy transition-colors py-0.5"
    >
      <span>{children}</span>
      <span
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[1px] bg-lime scale-x-0 origin-left"
      />
    </Link>
  );
};

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [showNewsletterForm, setShowNewsletterForm] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion || !footerRef.current) return;
      const items = footerRef.current.querySelectorAll('.footer-reveal-item');
      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: footerRef, dependencies: [prefersReducedMotion] }
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleBackToTop = () => {
    scrollTo(0, { duration: 1.4 });
  };

  return (
    <footer ref={footerRef} id="footer" className="bg-navy text-on-navy pt-section-lg pb-16 lg:pb-24">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-gutter-xl pb-section-md border-b border-dark-outline-variant">
          {/* Left White Logo */}
          <div className="footer-reveal-item md:col-span-6 lg:col-span-3 flex flex-col justify-between gap-gutter-lg">
            <Link to="/" className="flex items-center gap-gutter-sm self-start">
              <svg width="40" height="40" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="4" fill="#FFFFFF" />
                <path d="M18 7L26 14.5L18 22L10 14.5L18 7Z" stroke="#0B1440" strokeWidth="2" />
                <circle cx="18" cy="25.5" r="2.5" fill="#E87722" />
              </svg>
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-on-navy leading-none">Vivekananda</span>
                <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">ShikyaKendra</span>
              </div>
            </Link>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Nurturing fearless minds. One child, one classroom, one dream at a time.
            </p>
          </div>

          {/* Link Columns */}
          <div className="footer-reveal-item md:col-span-2 lg:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-lime mb-gutter-xs">What We Do</span>
            <FooterLink to="/learning">Learning &amp; Classes</FooterLink>
            <FooterLink to="/health">Health &amp; Wellbeing</FooterLink>
            <FooterLink to="/activities">Skills &amp; Activities</FooterLink>
            <FooterLink to="/safety">Safety &amp; Preparedness</FooterLink>
            <FooterLink to="/heritage">Heritage &amp; Values</FooterLink>
          </div>

          <div className="footer-reveal-item md:col-span-2 lg:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-lime mb-gutter-xs">About Us</span>
            <FooterLink to="/about">Our Story</FooterLink>
            <FooterLink to="/leadership">Leadership</FooterLink>
            <FooterLink to="/partners">Our Partners</FooterLink>
            <FooterLink to="/impact">Impact</FooterLink>
            <FooterLink to="/admissions">Admissions</FooterLink>
          </div>

          <div className="footer-reveal-item md:col-span-2 lg:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-lime mb-gutter-xs">Insight &amp; Legal</span>
            <FooterLink to="/resources">Resources</FooterLink>
            <FooterLink to="/insights">Insights</FooterLink>
            <FooterLink to="/legal/privacy">Privacy Policy</FooterLink>
            <FooterLink to="/legal/terms">Terms &amp; Conditions</FooterLink>
            <FooterLink to="/legal/cookies">Cookie Policy</FooterLink>
          </div>

          {/* Newsletter + Contact */}
          <div className="footer-reveal-item md:col-span-6 lg:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-lime">Newsletter</span>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Receive term circulars, Annual Day dates, and school news.
            </p>
            <div>
              {!showNewsletterForm && !subscribed && (
                <button
                  type="button"
                  onClick={() => setShowNewsletterForm(true)}
                  className="inline-flex items-center gap-gutter-sm bg-transparent text-on-navy border border-on-navy hover:bg-on-navy hover:text-navy transition-colors duration-250 px-gutter-md py-3 rounded-sm font-label text-label-md cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                  <span>Join Our Community</span>
                </button>
              )}

              {showNewsletterForm && !subscribed && (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <label className="sr-only" htmlFor="footer-newsletter-email">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@example.com"
                    className="bg-dark-surface-container border border-dark-outline-variant text-on-navy placeholder:text-dark-on-surface-variant/60 rounded-sm px-3 py-2.5 font-body text-body-md focus:border-lime focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 bg-lime text-on-lime hover:bg-sky-blue px-4 py-2 rounded-sm font-label text-label-md cursor-pointer"
                    >
                      <span>Subscribe</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewsletterForm(false)}
                      className="px-3 py-2 text-body-md text-dark-on-surface-variant hover:text-on-navy cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {subscribed && (
                <p className="font-body text-body-md text-lime">
                  Thank you! Term circulars will be sent to your inbox.
                </p>
              )}
            </div>
            <div className="pt-gutter-sm text-body-md text-dark-on-surface-variant flex flex-col gap-1">
              <span>{SCHOOL_INFO.shortLocation}</span>
              <span>{SCHOOL_INFO.email}</span>
              <span>{SCHOOL_INFO.phone}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="footer-reveal-item pt-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-body-md text-dark-on-surface-variant">
          <span>© 2026 Vivekananda ShikyaKendra. All Rights Reserved.</span>
          <div className="flex items-center gap-gutter-md font-label text-label-sm uppercase">
            <Link to="/contact" className="hover:text-on-navy transition-colors">
              Facebook
            </Link>
            <Link to="/contact" className="hover:text-on-navy transition-colors">
              Instagram
            </Link>
            <Link to="/contact" className="hover:text-on-navy transition-colors">
              YouTube
            </Link>
          </div>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-on-navy hover:text-lime transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Back to top</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_upward
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
