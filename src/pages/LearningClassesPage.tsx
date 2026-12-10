import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { ScrollFillText } from '../components/ScrollFillText';
import { StackedPanels } from '../components/StackedPanels';
import { PhotoStrip } from '../components/PhotoStrip';
import { StatsGrid } from '../components/StatsGrid';
import { RevealImage } from '../components/RevealImage';
import { ProgrammeList, ProgrammeItem } from '../components/ProgrammeList';
import { Button } from '../components/Button';

const LEARNING_STATS = [
  { value: 240, suffix: '+', label: 'Students enrolled from Balvatika to Class 5' },
  { value: 14, label: 'Trained primary educators and mentors' },
  { value: 8, label: 'Bright, ventilated learning classrooms' },
  { value: 2400, suffix: '+', label: 'Odia, English & illustrated science library books' },
  { value: 6, label: 'Student activity clubs across science & arts' },
  { value: 18, suffix: ':1', label: 'Student-to-teacher ratio for personal care' },
];

const PROGRAMMES: ProgrammeItem[] = [
  {
    titleLine1: 'Pre-Primary',
    titleLine2: 'Balvatika (Ages 3–5)',
    subtitle: 'Foundational Stage · Play-Way',
    description:
      'Play-way storytelling, Odia and English phonics, rhythmic movement, clay modelling, and gentle social habits in a warm, home-like room.',
    details: [
      'Timings: 8:00 AM – 11:30 AM (Monday to Saturday)',
      'Morning mid-day nutrition & supervised outdoor sand-play',
      'Termly parent conversations instead of written tests',
    ],
    thumbSrc: IMAGES.learningStripPlay,
    thumbAlt: 'Balvatika children playing with wooden blocks',
  },
  {
    titleLine1: 'Classes 1 – 2',
    titleLine2: 'Foundational Years',
    subtitle: 'Ages 6–8 · Bilingual Literacy',
    description:
      'Structured reading and writing in Odia and English, concrete arithmetic with manipulatives, nature walks around Kuruda, and daily moral stories.',
    details: [
      'Timings: 7:30 AM – 1:00 PM',
      'Bilingual storybooks and number-sense kits in every desk group',
      'Continuous joyful assessment without high-stakes exam anxiety',
    ],
    thumbSrc: IMAGES.commitmentLearning,
    thumbAlt: 'Primary students reading bilingual storybooks',
  },
  {
    titleLine1: 'Classes 3 – 5',
    titleLine2: 'Preparatory Wing',
    subtitle: 'Ages 8–11 · Inquiry & STEM',
    description:
      'Independent reading, environmental science projects, basic computer literacy, Sanskrit shlokas, and student-led morning assemblies.',
    details: [
      'Timings: 7:30 AM – 1:30 PM',
      'Annual Science Fair project mentoring & kitchen-garden observation',
      'Computer basics & block-level scholarship readiness',
    ],
    thumbSrc: IMAGES.featuredScienceFair,
    thumbAlt: 'Class 5 students presenting science exhibition models',
  },
];

export const LearningClassesPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      {/* 1. Editorial Intro Split */}
      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-xl items-end">
          <div className="col-span-12 lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Learning & Classes"
              line1="Education is the cornerstone"
              line2="of character and lifelong curiosity."
              as="h1"
              size="display-lg"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-md pb-2">
            <p className="font-body text-body-lg text-body-grey text-pretty">
              From Balvatika to Class 5 in Kuruda, Bahanaga, every classroom fosters bilingual fluency in Odia and
              English alongside fearless self-expression.
            </p>
          </div>
        </div>
      </section>

      {/* 2. InnerHero with Parallax & Progress Bar */}
      <InnerHero
        sectionLabel="Foundational Stage · Balvatika – Class 5"
        headlineLines={['Joyful classrooms built for', 'curious primary minds.']}
        imageSrc={IMAGES.learningHeroClassroom}
        imageAlt="Indian primary school students raising hands in a sunlit classroom"
      />

      {/* 3. Word-by-Word Scroll Fill Statement */}
      <section className="border-t border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop text-center">
          <ScrollFillText
            text="We believe primary education is not rote memorisation—it is the quiet awakening of courage, clear thinking, and joy in every child across Kuruda and Bahanaga."
            className="font-display text-display-md leading-tight"
          />
        </div>
      </section>

      {/* 4. Stacked Pinned Full-Bleed Photo Panels */}
      <StackedPanels
        panels={[
          {
            label: '01 · Child-First Pedagogy',
            headlineLines: ['We believe everything begins', 'with attentive listening.'],
            description:
              'Small groups and warm Odia-English instruction help every learner ask questions openly from day one.',
            imageSrc: IMAGES.impactBannerLearning,
            imageAlt: 'Students raising hands enthusiastically in class',
          },
          {
            label: '02 · Dedicated Mentorship',
            headlineLines: ['Patient teachers build', 'lifelong self-belief.'],
            description:
              'With an 18:1 student-teacher ratio, mentors track every child’s reading fluency, number sense, and emotional confidence.',
            imageSrc: IMAGES.impactBannerTeachers,
            imageAlt: 'Teacher guiding students with a classroom globe',
          },
        ]}
      />

      {/* 5. Horizontal Scrubbing 8-Photo Strip */}
      <section className="border-b border-divider pt-section-md lg:pt-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="Classroom Practice"
            line1="Eight daily rhythms"
            line2="of active primary learning."
          />
        </div>
        <PhotoStrip />
      </section>

      {/* 6. 3x2 Animated StatsGrid */}
      <section id="stats" className="border-b border-divider py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="At a Glance"
            line1="Measurable depth"
            line2="across every grade."
          />
          <StatsGrid stats={LEARNING_STATS} />
        </div>
      </section>

      {/* 7. Full-Bleed Quote Image */}
      <section className="relative w-full h-[420px] lg:h-[500px] bg-navy overflow-hidden flex items-center">
        <RevealImage
          src={IMAGES.learningQuoteBanner}
          alt="Open storybooks on a sunlit wooden desk"
          speed={1.06}
          className="absolute inset-0 w-full h-full opacity-45"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop text-center flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-lime">Swami Vivekananda</span>
          <blockquote className="font-display text-display-md text-on-navy text-balance">
            “Education is the manifestation of the perfection already in man.”
          </blockquote>
        </div>
      </section>

      {/* 8. Interactive ProgrammeList with Floating Cursor Thumbnail */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Curriculum"
              line1="Classes &"
              line2="Learning Programmes"
            />
          </div>
          <ProgrammeList items={PROGRAMMES} />
        </div>
      </section>

      {/* 9. Closing Collaborate CTA */}
      <section id="collaborate" className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-lg items-center">
          <div className="col-span-12 lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface">Join Our Mission</span>
          </div>
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
            <TwoToneHeading line1="Collaborate" line2="With Us" size="display-lg" />
            <p className="font-body text-body-lg text-body-grey max-w-2xl text-pretty">
              Visit our classrooms in Kuruda, speak with our teachers, or support our school library and scholarship fund.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button to="/admissions" variant="primary">
                Admissions
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
