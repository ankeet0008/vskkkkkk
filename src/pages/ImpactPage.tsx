import React from 'react';
import { IMAGES } from '../data/schoolData';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { StatsGrid } from '../components/StatsGrid';
import { Button } from '../components/Button';

const IMPACT_STATS = [
  { value: 240, suffix: '+', label: 'Primary students enrolled from Balvatika to Class 5' },
  { value: 2400, suffix: '+', label: 'Bilingual library books circulated each term' },
  { value: 42000, suffix: '+', label: 'Hot balanced mid-day meals served yearly' },
  { value: 480, label: 'Annual paediatric & vision check-ups completed' },
  { value: 65, suffix: '+', label: 'Working student science fair models exhibited' },
  { value: 14, label: 'Years serving families in Kuruda, Bahanaga' },
];

const IMPACT_BANNERS = [
  {
    kicker: '01 · Learning & Foundational Inquiry',
    img: IMAGES.impactBannerLearning,
    alt: 'Students raising hands in classroom',
    caption: 'Attentive bilingual Odia & English classrooms with an 18:1 student-teacher ratio.',
  },
  {
    kicker: '02 · Health & Mid-Day Nutrition',
    img: IMAGES.healthMiddayMeal,
    alt: 'Mid-day nutrition kitchen and meal',
    caption: 'Wholesome vegetables grown in part by our student kitchen garden club.',
  },
  {
    kicker: '03 · Coastal Odisha Safety',
    img: IMAGES.safetyEvacuationDrill,
    alt: 'Calm campus evacuation and weather preparedness drill',
    caption: 'OSDMA-aligned monsoon readiness, female van attendants, and calm muster drills.',
  },
];

export const ImpactPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="Our Impact"
            line1="Real numbers,"
            line2="lifelong foundations."
            as="h1"
            size="display-lg"
          />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg border-b border-divider bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <StatsGrid stats={IMPACT_STATS} />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg flex flex-col gap-gutter-xl max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        {IMPACT_BANNERS.map((item) => (
          <div
            key={item.kicker}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center border border-divider rounded-sm p-gutter-lg bg-light-surface"
          >
            <div className="lg:col-span-6">
              <RevealImage
                src={item.img}
                alt={item.alt}
                speed={1.04}
                className="w-full h-[240px] lg:h-[300px] rounded-sm"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-navy">{item.kicker}</span>
              <p className="font-headline text-headline-md text-light-on-surface">{item.caption}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="py-section-md lg:py-section-lg border-t border-divider bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <div>
            <TwoToneHeading
              sectionLabel="Stories of Change"
              line1="See our impact"
              line2="in the classroom."
            />
          </div>
          <Button to="/insights" variant="primary">
            View Stories
          </Button>
        </div>
      </section>
    </main>
  );
};
