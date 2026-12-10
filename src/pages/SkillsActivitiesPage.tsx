import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { StatsGrid } from '../components/StatsGrid';
import { Button } from '../components/Button';

const ACTIVITIES = [
  {
    title: 'Art & Craft',
    desc: 'Drawing, clay modelling, origami, and seasonal wall-art that build fine motor confidence.',
    img: IMAGES.commitmentSkills,
    alt: 'Art and Craft',
  },
  {
    title: 'Music & Dance',
    desc: "Prayer songs, patriotic chorus, and folk rhythms celebrating Odisha's artistic heritage.",
    img: IMAGES.featuredAnnualDay,
    alt: 'Music and Dance',
  },
  {
    title: 'Sports & Games',
    desc: 'Kho-kho, kabaddi, relay races, and playground teamwork every afternoon.',
    img: IMAGES.commitmentHealth,
    alt: 'Sports and Games',
  },
  {
    title: 'Computer Basics',
    desc: 'Guided keyboarding, educational puzzles, and safe digital familiarity for Classes 3–5.',
    img: IMAGES.learningStripComputers,
    alt: 'Computer Basics',
  },
  {
    title: 'Sanskrit & Moral Stories',
    desc: "Simple Sanskrit verses, Panchatantra fables, and tales from Swami Vivekananda's life.",
    img: IMAGES.heritageVivekanandaPortrait,
    alt: 'Sanskrit and Moral Stories',
  },
  {
    title: 'Gardening & Science Fair',
    desc: 'Kitchen-garden beds tended by students and annual hands-on science exhibitions.',
    img: IMAGES.skillsGardening,
    alt: 'Gardening and Science Fair',
  },
];

export const SkillsActivitiesPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-12 gap-gutter-xl items-end">
          <div className="col-span-12 lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Skills & Activities"
              line1="Hands that create,"
              line2="minds that explore."
              as="h1"
              size="display-lg"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 pb-2">
            <p className="font-body text-body-lg text-body-grey">
              From watercolor painting and Odissi rhythm to school gardening, computer basics, Sanskrit shlokas, and our
              annual Science Fair.
            </p>
          </div>
        </div>
      </section>

      <InnerHero
        sectionLabel="Clubs & Exploration · 03 / 05"
        headlineLines={['Creativity beyond the', 'textbook page.']}
        imageSrc={IMAGES.skillsGardening}
        imageAlt="Students tending organic vegetable beds in the school kitchen garden"
      />

      {/* Activity Cards Grid */}
      <section id="activities" className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Clubs & Crafts"
              line1="Co-Curricular"
              line2="Programmes"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {ACTIVITIES.map((act) => (
              <article
                key={act.title}
                className="border border-divider rounded-sm overflow-hidden flex flex-col bg-light-surface group"
              >
                <RevealImage src={act.img} alt={act.alt} className="w-full h-56" />
                <div className="p-gutter-lg flex flex-col gap-2">
                  <h3 className="font-title text-title-lg text-light-on-surface">{act.title}</h3>
                  <p className="font-body text-body-md text-body-grey">{act.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Row & Events Calendar */}
      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <TwoToneHeading
              sectionLabel="Annual Calendar"
              line1="Key School"
              line2="Events"
            />
            <StatsGrid
              stats={[
                { value: 6, suffix: ' hrs', label: 'Weekly co-curricular activity hours per student' },
              ]}
              columnsClassName="grid-cols-1"
            />
          </div>
          <div className="lg:col-span-7 bg-light-surface border border-divider rounded-sm divide-y divide-divider self-start">
            <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-2">
              <span className="font-title text-title-lg text-light-on-surface">
                National Youth Day (Vivekananda Jayanti)
              </span>
              <span className="font-mono text-mono-sm text-navy">12 January</span>
            </div>
            <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-2">
              <span className="font-title text-title-lg text-light-on-surface">
                Annual Science &amp; Craft Exhibition
              </span>
              <span className="font-mono text-mono-sm text-navy">14 November</span>
            </div>
            <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-2">
              <span className="font-title text-title-lg text-light-on-surface">Annual Sports Meet</span>
              <span className="font-mono text-mono-sm text-navy">18 December</span>
            </div>
            <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-2">
              <span className="font-title text-title-lg text-light-on-surface">Annual Cultural Day</span>
              <span className="font-mono text-mono-sm text-navy">26 January</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <TwoToneHeading line1="Visit a club session" line2="at Kuruda." />
          <Button to="/admissions" variant="primary">
            Admissions
          </Button>
        </div>
      </section>
    </main>
  );
};
