import React from 'react';
import { IMAGES } from '../data/schoolData';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { ScrollFillText } from '../components/ScrollFillText';
import { Button } from '../components/Button';

export const HeritageValuesPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <TwoToneHeading
              sectionLabel="Heritage & Values"
              line1="Rooted in Odia culture"
              line2="and Swami Vivekananda's ideals."
              as="h1"
              size="display-lg"
            />
            <p className="font-body text-body-lg text-body-grey max-w-xl">
              Every morning begins with assembly, gratitude, and stories of courage—connecting children to Odia
              language, cultural festivals, and selfless service.
            </p>
          </div>
          <div className="lg:col-span-5">
            <RevealImage
              src={IMAGES.heritageVivekanandaPortrait}
              alt="Portrait of Swami Vivekananda with marigold flowers"
              speed={1.05}
              immediate
              className="w-full h-[380px] lg:h-[460px] rounded-sm"
            />
            <p className="font-label text-label-sm uppercase text-body-grey mt-2">
              Swami Vivekananda · Inspiration of our Kendra
            </p>
          </div>
        </div>
      </section>

      {/* Large Quote Section with Word-by-Word Scroll Fill */}
      <section className="bg-navy text-on-navy py-section-md lg:py-section-lg">
        <div className="max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop text-center flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-lime">Guiding Ideal</span>
          <ScrollFillText
            as="blockquote"
            text="“Arise, awake, and stop not until the goal is reached.”"
            startColor="#636B92"
            endColor="#FFFFFF"
            className="font-display text-display-md text-balance"
          />
          <p className="font-body text-body-lg text-dark-on-surface-variant">
            We teach children that strength of character and service to neighbours are the truest marks of learning.
          </p>
        </div>
      </section>

      {/* Morning Assembly & Festival Gallery */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="School Traditions"
            line1="Morning Assembly,"
            line2="Festivals & Seva Projects"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <div className="lg:col-span-7">
              <RevealImage
                src={IMAGES.heritageMorningAssembly}
                alt="Morning assembly in the school courtyard"
                speed={0.96}
                className="w-full h-[320px] lg:h-[400px] rounded-sm"
              />
              <p className="font-title text-title-lg text-light-on-surface mt-3">
                Daily Morning Assembly &amp; Odia Prayers
              </p>
            </div>
            <div className="lg:col-span-5">
              <RevealImage
                src={IMAGES.featuredAnnualDay}
                alt="Cultural festival dance"
                speed={1.06}
                className="w-full h-[320px] lg:h-[400px] rounded-sm"
              />
              <p className="font-title text-title-lg text-light-on-surface mt-3">
                Raja, Saraswati Puja &amp; Annual Day
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <TwoToneHeading line1="Discover our" line2="Eight Core Values." />
          <Button to="/about" variant="primary">
            Our Story
          </Button>
        </div>
      </section>
    </main>
  );
};
