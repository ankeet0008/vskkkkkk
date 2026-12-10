import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { StatsGrid } from '../components/StatsGrid';
import { Button } from '../components/Button';

const SAFETY_PILLARS = [
  {
    num: '01',
    title: 'Safe Campus & CCTV',
    desc: 'Gated perimeter, visitor logbook at the front desk, and CCTV coverage across corridors, gates, and play areas.',
  },
  {
    num: '02',
    title: 'Fire & Evacuation Drills',
    desc: 'Term-wise calm assembly and fire-safety drills so even our youngest learners know their muster points.',
  },
  {
    num: '03',
    title: 'First-Aid Training',
    desc: 'Stocked medical room, staff trained in basic paediatric first aid, and rapid parent notification protocols.',
  },
  {
    num: '04',
    title: 'Safe Transport',
    desc: 'Verified school vans with female attendants, speed governors, and strict drop-off verification.',
  },
  {
    num: '05',
    title: 'Child Protection Policy',
    desc: 'Zero-tolerance anti-bullying and child-safeguarding code signed by every teacher and staff member.',
  },
  {
    num: '06',
    title: 'Monsoon & Cyclone Preparedness',
    desc: 'OSDMA-aligned weather alerts, reinforced drainage, emergency lighting, and early-closure SMS alerts for coastal Balasore storms.',
  },
];

const SAFETY_STATS = [
  { value: 4, label: 'Safety & Evacuation Drills per Year' },
  { value: 100, suffix: '%', label: 'Staff Trained in Child Safeguarding' },
  { value: 16, label: 'Verified Campus & Van Checkpoints' },
];

export const SafetyPreparednessPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-xl items-end">
          <div className="col-span-12 lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Safety & Preparedness"
              line1="Preparedness protects"
              line2="every child in coastal Odisha."
              as="h1"
              size="display-lg"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 pb-2">
            <p className="font-body text-body-lg text-body-grey">
              Located in coastal Balasore district, our campus pairs daily child-protection safeguards with seasonal
              monsoon and cyclone readiness.
            </p>
          </div>
        </div>
      </section>

      <InnerHero
        sectionLabel="Campus Safeguards · 04 / 05"
        headlineLines={['Calm preparedness', 'turns risk into assurance.']}
        imageSrc={IMAGES.safetyEvacuationDrill}
        imageAlt="Students practicing a calm safety drill in the courtyard"
      />

      {/* Numbered Steps Layout */}
      <section className="border-t border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-12 lg:col-span-4">
            <TwoToneHeading
              sectionLabel="Protocols"
              line1="Six Pillars of"
              line2="Campus Safety"
            />
          </div>
          <div className="col-span-12 lg:col-span-8 flex flex-col divide-y divide-divider border-t border-b border-divider">
            {SAFETY_PILLARS.map((pillar) => (
              <div key={pillar.num} className="py-gutter-lg grid grid-cols-12 gap-gutter-md items-start">
                <span className="col-span-2 font-mono text-mono-sm text-navy">{pillar.num}</span>
                <div className="col-span-10">
                  <h3 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h3>
                  <p className="font-body text-body-md text-body-grey mt-1">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <StatsGrid stats={SAFETY_STATS} columnsClassName="grid-cols-1 md:grid-cols-3" />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <TwoToneHeading line1="Read our Child" line2="Safety Charter." />
          <Button to="/resources" variant="primary">
            Download Policy
          </Button>
        </div>
      </section>
    </main>
  );
};
