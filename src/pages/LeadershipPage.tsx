import React from 'react';
import { IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { TeamGrid, TeamMember } from '../components/TeamGrid';

const MANAGEMENT: TeamMember[] = [
  {
    name: SCHOOL_INFO.founderName,
    role: 'Founder & Managing Trustee',
    experience: '14 yrs · Patron',
    bio: 'Founded Vivekananda ShikyaKendra in Kuruda in 2012 to bring values-based elementary education to rural Balasore families, guided by Swami Vivekananda’s ideal of man-making education.',
    qualifications: 'Community Educator & Rural School Organizer, Bahanaga',
    img: IMAGES.founderPortrait,
  },
  {
    name: SCHOOL_INFO.principalName,
    role: 'Principal',
    experience: '12 yrs · Principal',
    bio: 'Leads bilingual Odia-English curriculum design, teacher mentoring, mid-day meal quality oversight, and close parent partnerships across Balvatika through Class 5.',
    qualifications: 'M.A., B.Ed. · Primary Curriculum & Child Development',
    img: IMAGES.principalPortrait,
  },
  {
    name: SCHOOL_INFO.coordinatorName,
    role: 'Academic Coordinator',
    experience: '9 yrs · STEM & Literacy',
    bio: 'Coordinates foundational numeracy workshops, annual science exhibition mentoring, and block-level primary scholarship preparation.',
    qualifications: 'B.Sc., D.El.Ed. · Science & Mathematics Pedagogy',
    img: IMAGES.teacherPortrait1,
  },
];

const TEACHERS: TeamMember[] = [
  {
    name: 'Smt. Prativa Mohapatra',
    role: 'Balvatika & Class 1',
    experience: '8 yrs · Early Years',
    bio: 'Specialises in play-way phonics, Odia and English storytelling, clay modelling, and joyful transition habits for our youngest Balvatika learners.',
    qualifications: 'D.El.Ed., Early Childhood Education Specialist',
    img: IMAGES.teacherPortrait2,
  },
  {
    name: 'Sri Debasis Rout',
    role: 'Classes 2–3 · Maths & Odia',
    experience: '7 yrs · Foundational',
    bio: 'Guides concrete arithmetic using wooden manipulatives, fluent Odia composition, and school morning assembly choirs.',
    qualifications: 'B.A., C.T. · Foundational Numeracy & Literature',
    img: IMAGES.teacherPortrait1,
  },
  {
    name: 'Smt. Lopamudra Dash',
    role: 'Classes 4–5 · Science & Safety',
    experience: '10 yrs · Preparatory',
    bio: 'Mentors upper-primary science exhibition models, computer lab fundamentals, the student kitchen garden, and campus child-safeguarding drills.',
    qualifications: 'B.Sc., B.Ed. · Environmental Science & Campus Safety Nodal Lead',
    img: IMAGES.teacherPortrait2,
  },
];

export const LeadershipPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="Leadership & Faculty"
            line1="Guided by educators"
            line2="who care deeply."
            as="h1"
            size="display-lg"
          />
        </div>
      </section>

      {/* Management & Principal */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="Trustees & School Heads"
            line1="Management &"
            line2="Principal"
            size="headline-lg"
          />
          <TeamGrid members={MANAGEMENT} />
        </div>
      </section>

      {/* Teachers by Class & Support Staff */}
      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="Classroom Mentors"
            line1="Teachers by Class"
            line2="& Child Support"
            size="headline-lg"
          />
          <TeamGrid members={TEACHERS} />
        </div>
      </section>
    </main>
  );
};
