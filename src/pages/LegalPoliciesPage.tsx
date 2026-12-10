import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSmoothScroll } from '../components/SmoothScroll';
import { TwoToneHeading } from '../components/TwoToneHeading';

export const LegalPoliciesPage: React.FC = () => {
  const { type } = useParams<{ type?: string }>();
  const { scrollTo } = useSmoothScroll();

  const activeSection =
    type === 'terms' ? 'terms' : type === 'cookies' ? 'cookies' : 'privacy';

  useEffect(() => {
    if (!type) return;
    const el = document.getElementById(activeSection);
    if (el) {
      const t = window.setTimeout(() => {
        scrollTo(el, { duration: 0.85, offset: -112 });
      }, 360);
      return () => window.clearTimeout(t);
    }
  }, [type, activeSection, scrollTo]);

  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="Last Updated: 01 February 2026"
            line1="Privacy Policy,"
            line2="Terms & Cookies"
            as="h1"
            size="display-lg"
          />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left Sticky TOC */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 flex flex-col gap-gutter-sm border-l border-divider pl-gutter-md">
              <span className="font-label text-label-sm uppercase text-navy">Contents</span>
              <Link
                to="/legal/privacy"
                className={`font-body text-body-md transition-colors ${
                  activeSection === 'privacy'
                    ? 'text-navy font-semibold'
                    : 'text-body-grey hover:text-navy'
                }`}
              >
                1. Privacy Policy
              </Link>
              <Link
                to="/legal/terms"
                className={`font-body text-body-md transition-colors ${
                  activeSection === 'terms'
                    ? 'text-navy font-semibold'
                    : 'text-body-grey hover:text-navy'
                }`}
              >
                2. Terms &amp; Conditions
              </Link>
              <Link
                to="/legal/cookies"
                className={`font-body text-body-md transition-colors ${
                  activeSection === 'cookies'
                    ? 'text-navy font-semibold'
                    : 'text-body-grey hover:text-navy'
                }`}
              >
                3. Cookie Policy
              </Link>
            </div>
          </aside>

          {/* Right Text Column */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl max-w-2xl">
            <section
              id="privacy"
              className={`flex flex-col gap-3 scroll-mt-28 transition-colors ${
                activeSection === 'privacy' ? 'border-l-2 border-lime pl-4' : ''
              }`}
            >
              <h2 className="font-headline text-headline-md text-light-on-surface">
                1. Privacy Policy
              </h2>
              <p className="font-body text-body-lg text-body-grey">
                Vivekananda ShikyaKendra respects the privacy of every parent, guardian, student, and visitor.
                Information submitted through admissions or contact forms is used solely for school communication and
                student enrolment in Kuruda, Bahanaga, Balasore.
              </p>
            </section>
            <section
              id="terms"
              className={`border-t border-divider pt-gutter-lg flex flex-col gap-3 scroll-mt-28 transition-colors ${
                activeSection === 'terms' ? 'border-l-2 border-lime pl-4' : ''
              }`}
            >
              <h2 className="font-headline text-headline-md text-light-on-surface">
                2. Terms &amp; Conditions
              </h2>
              <p className="font-body text-body-lg text-body-grey">
                All school circulars, academic calendars, and fee schedules published on this website are subject to
                updates by the School Management Committee prior to each academic term.
              </p>
            </section>
            <section
              id="cookies"
              className={`border-t border-divider pt-gutter-lg flex flex-col gap-3 scroll-mt-28 transition-colors ${
                activeSection === 'cookies' ? 'border-l-2 border-lime pl-4' : ''
              }`}
            >
              <h2 className="font-headline text-headline-md text-light-on-surface">
                3. Cookie Policy
              </h2>
              <p className="font-body text-body-lg text-body-grey">
                We use essential cookies to remember your consent preferences and ensure smooth navigation across
                pages. You may decline non-essential cookies at any time using the cookie settings banner.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};
