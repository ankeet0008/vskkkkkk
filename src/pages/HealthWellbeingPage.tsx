import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { StatsGrid } from '../components/StatsGrid';
import { ProgrammeList, ProgrammeItem } from '../components/ProgrammeList';
import { Button } from '../components/Button';

const HEALTH_STATS = [
  { value: 42000, suffix: '+', label: 'Hot balanced mid-day meals served annually' },
  { value: 480, label: 'Vision, dental & growth screenings per year' },
  { value: 12, label: 'Annual sports & community yoga mornings' },
];

const WELLBEING_PILLARS: ProgrammeItem[] = [
  {
    titleLine1: 'Nutritious',
    titleLine2: 'Mid-Day Meal',
    subtitle: 'Fresh Kitchen · Organic Greens',
    description:
      'Balanced rice, dal, seasonal vegetables from our student kitchen garden, and filtered drinking water served in hygienic stainless-steel dining halls.',
    details: [
      'Weekly menu reviewed with local nutrition guidance and parent committee oversight',
      'Dedicated handwashing stations supervised before and after meals',
    ],
    thumbSrc: IMAGES.healthMiddayMeal,
    thumbAlt: 'Freshly cooked nutritious mid-day meal',
  },
  {
    titleLine1: 'Regular Health',
    titleLine2: 'Check-Ups & Hygiene',
    subtitle: 'Preventive Paediatric Care',
    description:
      'Bi-annual medical camps with Bahanaga community health doctors, dental and eyesight checks, and everyday hygiene habits.',
    details: [
      'Individual student health cards shared with parents after every screening',
      'Clean filtered RO drinking water stations across every corridor',
    ],
    thumbSrc: IMAGES.heroSchoolChildren,
    thumbAlt: 'Healthy primary school students',
  },
  {
    titleLine1: 'Yoga, P.E.',
    titleLine2: '& Child Counselling',
    subtitle: 'Calm Mind · Active Body',
    description:
      'Daily pranayama and Surya Namaskar, outdoor kho-kho and relay games, and an empathetic listening space for every child.',
    details: [
      'Daily 25-minute morning yoga & breathing session on the school lawn',
      'Trained child-wellbeing nodal teacher available throughout school hours',
    ],
    thumbSrc: IMAGES.commitmentHealth,
    thumbAlt: 'Children practicing morning yoga outdoors',
  },
];

export const HealthWellbeingPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-xl items-end">
          <div className="col-span-12 lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Health & Wellbeing"
              line1="Healthy bodies anchor"
              line2="joyful, fearless minds."
              as="h1"
              size="display-lg"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 pb-2">
            <p className="font-body text-body-lg text-body-grey text-pretty">
              Every school day begins with morning yoga, clean drinking water, freshly cooked mid-day nutrition, and
              attentive care for every child.
            </p>
          </div>
        </div>
      </section>

      <InnerHero
        sectionLabel="Morning Yoga & Nutrition · 02 / 05"
        headlineLines={['Daily nourishment and', 'active outdoor wellbeing.']}
        imageSrc={IMAGES.commitmentHealth}
        imageAlt="Children practicing morning yoga on the school lawn"
      />

      {/* Photo Strip */}
      <section className="border-t border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Daily Care"
              line1="Nourishment, hygiene,"
              line2="and active outdoor play."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <RevealImage
                src={IMAGES.healthMiddayMeal}
                alt="Nutritious mid-day meal"
                speed={0.96}
                className="w-full h-[300px] rounded-sm"
              />
              <span className="font-label text-label-sm uppercase text-navy">01 · Mid-Day Meal</span>
            </div>
            <div className="flex flex-col gap-2 md:mt-8">
              <RevealImage
                src={IMAGES.commitmentHealth}
                alt="Morning yoga session"
                speed={1.06}
                className="w-full h-[300px] rounded-sm"
              />
              <span className="font-label text-label-sm uppercase text-navy">02 · Yoga &amp; Sports</span>
            </div>
            <div className="flex flex-col gap-2">
              <RevealImage
                src={IMAGES.heroSchoolChildren}
                alt="Smiling healthy children"
                speed={0.96}
                className="w-full h-[300px] rounded-sm"
              />
              <span className="font-label text-label-sm uppercase text-navy">03 · Child Wellbeing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section id="health-stats" className="border-b border-divider py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <StatsGrid stats={HEALTH_STATS} columnsClassName="grid-cols-1 md:grid-cols-3" />
        </div>
      </section>

      {/* Programme Blocks */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Wellbeing Pillars"
              line1="Complete care across"
              line2="nutrition, movement & health."
            />
          </div>
          <ProgrammeList items={WELLBEING_PILLARS} />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-lg items-center">
          <div className="col-span-12 lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface">Join Our Mission</span>
          </div>
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
            <TwoToneHeading line1="Collaborate" line2="With Us" size="display-lg" />
            <p className="font-body text-body-lg text-body-grey max-w-2xl">
              Support our mid-day nutrition kitchen or volunteer for our seasonal health check-up camps in Kuruda.
            </p>
            <div>
              <Button to="/contact" variant="primary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
