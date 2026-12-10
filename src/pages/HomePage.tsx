import React, { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { useSmoothScroll } from '../components/SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Button } from '../components/Button';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { CommitmentsList, CommitmentItem } from '../components/CommitmentsList';
import { StatsGrid } from '../components/StatsGrid';

interface HomePageProps {
  heroReady: boolean;
}

const COMMITMENT_ITEMS: CommitmentItem[] = [
  {
    title: 'Learning & Classes',
    description:
      'Small-group foundational literacy in Odia and English, hands-on mathematics, and joyful classroom inquiry from Balvatika to Class 5.',
    img: IMAGES.commitmentLearning,
    alt: 'Learning and Classes at Vivekananda ShikyaKendra',
    to: '/learning',
  },
  {
    title: 'Health & Wellbeing',
    description:
      'Nutritious mid-day meals, regular health check-ups, clean drinking water, daily morning yoga, and attentive child care.',
    img: IMAGES.commitmentHealth,
    alt: 'Morning yoga and health care at school',
    to: '/health',
  },
  {
    title: 'Skills & Activities',
    description:
      'Watercolor art, paper craft, music, gardening, computer basics, and annual science fairs that spark creative confidence.',
    img: IMAGES.commitmentSkills,
    alt: 'Art, craft, and skill building activities',
    to: '/activities',
  },
  {
    title: 'Safety & Preparedness',
    description:
      'Gated campus supervision, first-aid readiness, safe school transport, and seasonal monsoon and cyclone preparedness drills for coastal Odisha.',
    img: IMAGES.safetyEvacuationDrill,
    alt: 'Campus safety and preparedness drill',
    to: '/safety',
  },
  {
    title: 'Heritage & Values',
    description:
      'Daily morning assembly, Swami Vivekananda stories, Odia cultural festivals, and community service projects that build character.',
    img: IMAGES.heritageMorningAssembly,
    alt: 'Daily morning assembly and cultural heritage',
    to: '/heritage',
  },
];

const HOME_STATS = [
  { value: 240, suffix: '+', label: 'Primary Students Enrolled (Balvatika – Class 5)' },
  { value: 14, label: 'Dedicated Teachers & Caregivers' },
  { value: 14, suffix: ' yrs', label: 'Years of Service in Kuruda, Bahanaga' },
  { value: 38, suffix: '+', label: 'District & Block Academic & Cultural Awards' },
  { value: 2400, suffix: '+', label: 'Odia & English Library Books' },
  { value: 100, suffix: '%', label: 'Mid-Day Meal & Hygiene Coverage' },
];

export const HomePage: React.FC<HomePageProps> = ({ heroReady }) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const heroRevealedRef = useRef(false);

  const { scrollTo, refreshScrollTrigger } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  // Hero reveal tied to heroReady from Preloader + scroll parallax
  useGSAP(
    () => {
      const hero = heroRef.current;
      const img = heroImgRef.current;
      if (!hero) return;

      const lines = hero.querySelectorAll('.home-hero-line');
      const meta = hero.querySelectorAll('.home-hero-fade');

      if (prefersReducedMotion) {
        gsap.set(lines, { yPercent: 0, opacity: 1 });
        gsap.set(meta, { y: 0, opacity: 1 });
        if (img) gsap.set(img, { scale: 1, opacity: 1, yPercent: 0 });
        return;
      }

      if (!heroReady) {
        gsap.set(lines, { yPercent: 110 });
        gsap.set(meta, { y: 20, opacity: 0 });
        if (img) gsap.set(img, { scale: 1.12, opacity: 0.4 });
        return;
      }

      if (!heroRevealedRef.current) {
        heroRevealedRef.current = true;
        if (img) {
          gsap.to(img, {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: 'expo.out',
          });
        }
        gsap.to(lines, {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'expo.out',
          delay: 0.08,
        });
        gsap.to(meta, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.25,
        });
      }

      if (img && !isTouch) {
        gsap.to(img, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: scopeRef, dependencies: [heroReady, prefersReducedMotion, isTouch] }
  );

  return (
    <main ref={scopeRef} id="top" className="min-h-screen">
      {/* 1. Full-Screen Hero */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[600px] lg:min-h-[700px] flex items-end overflow-hidden bg-navy"
      >
        <img
          ref={heroImgRef}
          src={IMAGES.heroSchoolChildren}
          alt="Smiling Indian elementary school children in navy and white uniform walking through the Kuruda campus"
          referrerPolicy="no-referrer"
          onLoad={() => refreshScrollTrigger()}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/20" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-page-margin-mobile lg:px-page-margin-desktop py-section-md lg:py-section-lg grid grid-cols-12 gap-gutter-lg items-end">
          <div className="col-span-12 lg:col-span-9 flex flex-col gap-gutter-lg">
            <div className="home-hero-fade inline-flex items-center gap-gutter-sm">
              <span className="w-1.5 h-1.5 bg-lime inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-navy">Welcome</span>
            </div>

            <h1 className="font-display text-display-lg text-on-navy text-balance">
              <span className="block overflow-hidden">
                <span className="home-hero-line block will-change-transform">Shaping minds that</span>
              </span>
              <span className="block overflow-hidden">
                <span className="home-hero-line block will-change-transform">feel fearless.</span>
              </span>
            </h1>

            <p className="home-hero-fade font-body text-body-lg text-on-navy/90 max-w-xl text-pretty">
              An elementary school in Kuruda, Bahanaga, Balasore, Odisha — rooted in Swami Vivekananda&apos;s ideals
              of character, service, and joyful curiosity.
            </p>

            <div className="home-hero-fade">
              <Button
                variant="primary"
                onClick={() => scrollTo('#about', { duration: 1.1 })}
              >
                Discover More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-lg">
          <div className="col-span-12 lg:col-span-4">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="w-1.5 h-1.5 bg-light-on-surface inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-light-on-surface">About Us</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-xl">
            <TwoToneHeading
              line1="Vivekananda"
              line2="ShikyaKendra"
              size="display-lg"
            />
            <p className="font-body text-body-lg text-body-grey max-w-2xl text-pretty">
              Established in {SCHOOL_INFO.establishedYear} in Kuruda, Bahanaga, Balasore, Vivekananda ShikyaKendra is a
              community-rooted primary school dedicated to nurturing confident, compassionate young learners from
              Balvatika through Class 5. Inspired by Swami Vivekananda&apos;s call for man-making education, our
              classrooms blend foundational literacy, numeracy, Odia heritage, and everyday service.
            </p>

            {/* Two Overlapping Portrait Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start pt-gutter-md">
              <div className="sm:col-span-5">
                <RevealImage
                  src={IMAGES.founderPortrait}
                  alt="School Founder portrait"
                  speed={0.96}
                  className="w-full h-[360px] rounded-sm"
                />
                <div className="mt-gutter-sm">
                  <p className="font-title text-title-lg text-light-on-surface">{SCHOOL_INFO.founderName}</p>
                  <p className="font-label text-label-sm uppercase text-body-grey">Founder &amp; Patron</p>
                </div>
              </div>
              <div className="sm:col-span-5 sm:col-start-6 sm:mt-12">
                <RevealImage
                  src={IMAGES.principalPortrait}
                  alt="School Principal portrait"
                  speed={1.06}
                  className="w-full h-[360px] rounded-sm"
                />
                <div className="mt-gutter-sm">
                  <p className="font-title text-title-lg text-light-on-surface">{SCHOOL_INFO.principalName}</p>
                  <p className="font-label text-label-sm uppercase text-body-grey">Principal</p>
                </div>
              </div>
            </div>

            <div>
              <Button to="/about" variant="secondary">
                Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Carousel ("01 / 04") */}
      <section className="border-b border-divider py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Featured"
              line1="Moments across"
              line2="our Kuruda campus."
            />
          </div>
          <FeaturedCarousel />
        </div>
      </section>

      {/* 4. Our Commitments */}
      <section id="commitments" className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="grid grid-cols-12 gap-gutter-lg mb-gutter-xl">
            <div className="col-span-12 lg:col-span-4">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="w-1.5 h-1.5 bg-light-on-surface inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase text-light-on-surface">Our Commitments</span>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <TwoToneHeading
                line1="Every child deserves"
                line2="a joyful, safe foundation."
              />
            </div>
          </div>

          <CommitmentsList items={COMMITMENT_ITEMS} />
        </div>
      </section>

      {/* 5. Our Impact */}
      <section id="impact" className="border-b border-divider py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="Our Impact"
            line1="Measurable care"
            line2="across every classroom."
          />

          <StatsGrid stats={HOME_STATS} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-md">
            <RevealImage
              src={IMAGES.impactBannerLearning}
              alt="Students raising hands in classroom"
              speed={0.96}
              className="h-[260px] lg:h-[320px] rounded-sm"
            />
            <RevealImage
              src={IMAGES.impactBannerTeachers}
              alt="Teacher guiding students with a globe"
              speed={1.06}
              className="h-[260px] lg:h-[320px] rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* 6. Join Our Mission / Admissions CTA */}
      <section id="admissions" className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-lg items-center">
          <div className="col-span-12 lg:col-span-4">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="w-1.5 h-1.5 bg-light-on-surface inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-light-on-surface">Join Our Mission</span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
            <TwoToneHeading
              line1="Collaborate"
              line2="With Us"
              size="display-lg"
            />
            <p className="font-body text-body-lg text-body-grey max-w-2xl text-pretty">
              Whether you are a parent seeking a nurturing primary school in Balasore, an educator who shares Swami
              Vivekananda&apos;s ideals, or a community well-wisher, we welcome you to visit our campus.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button to="/admissions" variant="primary">
                Admissions
              </Button>
              <Button to="/contact" variant="secondary">
                Visit Campus
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Campus & Location Block with Map */}
      <section id="campus" className="py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <TwoToneHeading
              sectionLabel="Campus & Location"
              line1="Kuruda,"
              line2="Bahanaga, Balasore"
            />
            <p className="font-body text-body-lg text-body-grey">
              {SCHOOL_INFO.addressLines[0]}
              <br />
              {SCHOOL_INFO.addressLines[1]}
              <br />
              {SCHOOL_INFO.addressLines[2]}
            </p>
            <div className="pt-gutter-sm flex flex-col gap-gutter-xs font-body text-body-md text-body-grey">
              <span>School Hours: {SCHOOL_INFO.hours}</span>
              <span>Office Phone: {SCHOOL_INFO.phone}</span>
              <span>Email: {SCHOOL_INFO.email}</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface border border-divider rounded-sm p-gutter-md lg:p-gutter-lg">
            <div className="relative w-full h-[280px] lg:h-[320px] bg-light-surface-container rounded-sm overflow-hidden flex items-center justify-center border border-divider">
              <svg viewBox="0 0 600 300" className="w-full h-full" aria-label="Map of Kuruda, Bahanaga, Balasore, Odisha">
                <rect width="600" height="300" fill="#F0F2F5" />
                <path d="M0 190 Q180 150 360 175 T600 130" stroke="#C6C5D0" strokeWidth="10" fill="none" />
                <path d="M240 0 L285 300" stroke="#E4E1E6" strokeWidth="6" fill="none" />
                <path d="M90 60 L520 250" stroke="#E4E1E6" strokeWidth="4" fill="none" />
                <circle cx="272" cy="164" r="14" fill="#C8F56A" stroke="#0B1440" strokeWidth="3" />
                <circle cx="272" cy="164" r="4" fill="#0B1440" />
                <text x="294" y="158" fontFamily="Montserrat, sans-serif" fontSize="13" fontWeight="600" fill="#0B1440">
                  Vivekananda ShikyaKendra
                </text>
                <text x="294" y="176" fontFamily="Commissioner, sans-serif" fontSize="11" fill="#46464F">
                  Kuruda, Bahanaga, Balasore
                </text>
                <text x="45" y="178" fontFamily="Spline Sans Mono, monospace" fontSize="10" fill="#767680">
                  NH-16
                </text>
                <text x="455" y="122" fontFamily="Spline Sans Mono, monospace" fontSize="10" fill="#767680">
                  Towards Balasore
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
