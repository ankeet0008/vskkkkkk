import React, { useState } from 'react';
import { IMAGES } from '../data/schoolData';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { Button } from '../components/Button';

const VOICES = [
  {
    quote:
      '“Clean classrooms, warm mid-day meals, and genuine moral care—we could not ask for a better start for our son.”',
    author: '— Sri Pradeep Kumar Nayak, Class 3 Parent',
  },
  {
    quote:
      '“The teachers patiently helped my daughter read both Odia and English storybooks within her first year.”',
    author: '— Smt. Minati Behera, Class 1 Parent',
  },
  {
    quote:
      '“During monsoon warnings, the school office keeps every parent informed early and ensures safe van drop-offs.”',
    author: '— Sri Manoj Parida, Class 5 Parent',
  },
];

export const OurPartnersPage: React.FC = () => {
  const [voiceIdx, setVoiceIdx] = useState(0);

  const cycleVoice = (dir: number) => {
    setVoiceIdx((prev) => (prev + dir + VOICES.length) % VOICES.length);
  };

  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="Our Partners"
            line1="Parents, Alumni"
            line2="& Well-wishers."
            as="h1"
            size="display-lg"
          />
        </div>
      </section>

      {/* Partner / Alumni Cards Grid */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <article className="border border-divider rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <RevealImage
              src={IMAGES.parentPortrait}
              alt="Parent representative"
              className="w-full h-64 rounded-sm"
            />
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">Smt. Swarnalata Jena</h2>
              <p className="font-label text-label-sm uppercase text-body-grey">Parent Committee · Kuruda</p>
            </div>
            <p className="font-body text-body-md text-body-grey">
              “My daughter wakes up eager for morning assembly every single day. The teachers know every child by
              heart.”
            </p>
          </article>

          <article className="border border-divider rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <RevealImage
              src={IMAGES.teacherPortrait1}
              alt="Alumni portrait"
              className="w-full h-64 rounded-sm"
            />
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">Sri Satyajit Sahu</h2>
              <p className="font-label text-label-sm uppercase text-body-grey">Batch of 2017 · Alumnus</p>
            </div>
            <p className="font-body text-body-md text-body-grey">
              “The fearless curiosity I learned in Class 4 here carried me all the way through engineering college.”
            </p>
          </article>

          <article className="border border-divider rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <RevealImage
              src={IMAGES.founderPortrait}
              alt="Community well-wisher"
              className="w-full h-64 rounded-sm"
            />
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">Dr. Harekrushna Biswal</h2>
              <p className="font-label text-label-sm uppercase text-body-grey">Library &amp; Scholarship Patron</p>
            </div>
            <p className="font-body text-body-md text-body-grey">
              “Supporting children&apos;s books in Bahanaga is the most rewarding community investment our family
              makes.”
            </p>
          </article>
        </div>
      </section>

      {/* Parent Voices Slider */}
      <section className="py-section-md lg:py-section-lg bg-navy text-on-navy">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-lime">Parent Voices</span>
            <h2 className="font-display text-display-md text-on-navy">Trusted by families across Bahanaga.</h2>
            <div className="flex items-center gap-gutter-xs pt-2">
              <button
                type="button"
                onClick={() => cycleVoice(-1)}
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-dark-outline-variant rounded-sm inline-flex items-center justify-center hover:border-lime cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => cycleVoice(1)}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-dark-outline-variant rounded-sm inline-flex items-center justify-center hover:border-lime cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <blockquote className="font-display text-headline-lg text-on-navy text-balance">
              {VOICES[voiceIdx].quote}
            </blockquote>
            <p className="font-label text-label-md text-lime mt-gutter-md">{VOICES[voiceIdx].author}</p>
          </div>
        </div>
      </section>

      {/* Become a Well-wisher & Collaborate */}
      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <TwoToneHeading line1="Become a" line2="Well-wisher" />
            <p className="font-body text-body-lg text-body-grey mt-gutter-md">
              Sponsor a child&apos;s annual books, contribute to our library, or partner on school health camps.
            </p>
          </div>
          <div className="lg:col-span-6 flex lg:justify-end">
            <Button to="/contact" variant="primary">
              Collaborate With Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};
