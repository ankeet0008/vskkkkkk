import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { ScrollFillText } from '../components/ScrollFillText';
import { RevealImage } from '../components/RevealImage';
import { ValuesSection } from '../components/ValuesSection';
import { Button } from '../components/Button';

export const OurStoryPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      {/* 1. Inner Hero */}
      <InnerHero
        sectionLabel="About Us · Kuruda, Bahanaga"
        headlineLines={[
          'Rooted in a deep belief',
          'in every child’s potential.',
        ]}
        imageSrc={IMAGES.heritageMorningAssembly}
        imageAlt="Students gathered at Vivekananda ShikyaKendra"
        subtitle="Founded in 2012 in Kuruda, Bahanaga, Balasore, we serve families seeking a principled, joyful, and affordable primary school grounded in Indian values."
      />

      {/* 2. The Heart Of Our Mission */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-12 lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface">
              The Heart Of Our Mission
            </span>
          </div>
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
            <ScrollFillText
              text="We exist to give every child in Bahanaga block a fearless start—combining strong foundational academics with the character-building vision of Swami Vivekananda."
              className="font-display text-headline-lg text-balance"
            />
            <div>
              <Button to="/leadership" variant="primary">
                Meet Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission beside Tall Portrait */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div>
              <span className="font-label text-label-sm uppercase text-navy">Our Vision</span>
              <p className="font-body text-body-lg text-body-grey mt-2">
                A community where every primary school child learns without fear, speaks with honesty, and grows in
                service to society.
              </p>
            </div>
            <div className="border-t border-divider pt-gutter-lg">
              <span className="font-label text-label-sm uppercase text-navy">Our Mission</span>
              <p className="font-body text-body-lg text-body-grey mt-2">
                To deliver attentive, bilingual foundational education alongside mid-day nutrition, health care, and
                cultural pride.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <RevealImage
              src={IMAGES.megaMenuCampus}
              alt="Sunlit school veranda and courtyard"
              speed={1.05}
              className="w-full h-[360px] lg:h-[500px] rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* 4. ValuesSection (Pinned Scrub Timeline on Desktop, Accordion on Mobile) */}
      <ValuesSection />

      {/* 5. Our Journey Timeline */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading sectionLabel="Milestones" line1="Our" line2="Journey" />
          </div>
          <div className="lg:col-span-8 flex flex-col divide-y divide-divider border-t border-b border-divider">
            <div className="py-gutter-lg grid grid-cols-12 gap-4">
              <span className="col-span-3 font-mono text-mono-sm text-navy">2012</span>
              <p className="col-span-9 font-body text-body-lg text-body-grey">
                Founding of Vivekananda ShikyaKendra in Kuruda with 34 founding students across Balvatika and Class 1.
              </p>
            </div>
            <div className="py-gutter-lg grid grid-cols-12 gap-4">
              <span className="col-span-3 font-mono text-mono-sm text-navy">2016</span>
              <p className="col-span-9 font-body text-body-lg text-body-grey">
                Expansion to full primary wing (Balvatika to Class 5) and dedicated bilingual school library.
              </p>
            </div>
            <div className="py-gutter-lg grid grid-cols-12 gap-4">
              <span className="col-span-3 font-mono text-mono-sm text-navy">2021</span>
              <p className="col-span-9 font-body text-body-lg text-body-grey">
                Launch of mid-day nutrition kitchen, student computer lab, and coastal safety preparedness programme.
              </p>
            </div>
            <div className="py-gutter-lg grid grid-cols-12 gap-4">
              <span className="col-span-3 font-mono text-mono-sm text-navy">2026</span>
              <p className="col-span-9 font-body text-body-lg text-body-grey">
                Serving over 240 primary students across Bahanaga block with NEP-aligned play-way and science education.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
