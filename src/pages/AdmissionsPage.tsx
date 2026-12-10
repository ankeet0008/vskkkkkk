import React, { useState } from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { Accordion, AccordionItem } from '../components/Accordion';
import { Button } from '../components/Button';

const FAQS: AccordionItem[] = [
  {
    question: 'What is the medium of instruction?',
    answer:
      'Bilingual foundation in Odia and English, ensuring children read, write, and express themselves confidently in both languages.',
  },
  {
    question: 'Is school transport available from nearby villages?',
    answer:
      'Yes, supervised school vans cover Kuruda, Bahanaga, and surrounding panchayats with trained female attendants on board every trip.',
  },
  {
    question: 'Are merit scholarships or fee concessions offered?',
    answer:
      'Yes. Through the Vivekananda Merit & Seva Support fund, deserving families can apply for partial or full tuition assistance at admission.',
  },
  {
    question: 'What are the campus timings for Balvatika and primary classes?',
    answer:
      'Balvatika runs Monday to Saturday from 8:00 AM to 11:30 AM. Primary Classes 1 to 5 run from 7:30 AM to 1:30 PM including morning assembly and mid-day nutrition.',
  },
];

export const AdmissionsPage: React.FC = () => {
  const [formState, setFormState] = useState({
    parentName: '',
    childName: '',
    classApplying: 'Balvatika',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('vsk_admission_enquiries') || '[]');
      existing.push({ ...formState, submittedAt: new Date().toISOString() });
      localStorage.setItem('vsk_admission_enquiries', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Admissions 2026–27"
        headlineLines={['Begin your child’s', 'fearless journey.']}
        imageSrc={IMAGES.featuredAdmissions}
        imageAlt="Smiling Indian primary school student in navy and white uniform"
        subtitle="Open for Balvatika (Pre-Primary) through Class 5 at Vivekananda ShikyaKendra, Kuruda, Bahanaga."
      />

      {/* How to Apply (4 Numbered Steps) */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading sectionLabel="Enrolment Process" line1="How to" line2="Apply" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              {
                num: '01',
                title: 'Submit Enquiry',
                desc: 'Fill out the online enquiry form below or visit the Kuruda school office.',
              },
              {
                num: '02',
                title: 'Campus Interaction',
                desc: 'Visit with your child for an informal, welcoming classroom tour.',
              },
              {
                num: '03',
                title: 'Document Verification',
                desc: 'Submit birth certificate, Aadhaar copy, and previous report card if applicable.',
              },
              {
                num: '04',
                title: 'Enrolment Confirmation',
                desc: 'Complete fee registration and receive uniform & booklist details.',
              },
            ].map((step) => (
              <div key={step.num} className="border border-divider p-gutter-lg rounded-sm bg-light-surface">
                <span className="font-mono text-mono-sm text-navy">{step.num}</span>
                <h3 className="font-title text-title-lg mt-2 text-light-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-body-grey mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility, Documents, Dates, Fees */}
      <section className="py-section-md lg:py-section-lg border-b border-divider bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="bg-light-surface border border-divider p-gutter-lg lg:p-gutter-xl rounded-sm">
            <h3 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
              Eligibility &amp; Age by Class
            </h3>
            <ul className="divide-y divide-divider font-body text-body-md text-body-grey">
              <li className="py-2 flex justify-between gap-4">
                <span>Balvatika (Pre-Primary)</span>
                <span className="font-mono text-navy shrink-0">3+ to 5 years</span>
              </li>
              <li className="py-2 flex justify-between gap-4">
                <span>Class 1</span>
                <span className="font-mono text-navy shrink-0">6+ years (NEP aligned)</span>
              </li>
              <li className="py-2 flex justify-between gap-4">
                <span>Classes 2 – 5</span>
                <span className="font-mono text-navy shrink-0">7 to 11 years</span>
              </li>
            </ul>
          </div>
          <div className="bg-light-surface border border-divider p-gutter-lg lg:p-gutter-xl rounded-sm">
            <h3 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
              Documents &amp; Fee Overview
            </h3>
            <ul className="list-disc pl-5 font-body text-body-md text-body-grey flex flex-col gap-2">
              <li>Birth Certificate &amp; 3 Passport-size Photos</li>
              <li>Transfer Certificate (for Classes 2–5)</li>
              <li>Important Dates: Forms open 15 Feb 2026 · Term starts 02 April 2026</li>
              <li>Monthly Tuition: ₹650 – ₹800 · Merit &amp; Seva scholarships available</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs Accordion (Prompt 21) */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading
              sectionLabel="Parent Guide"
              line1="Frequently Asked"
              line2="Questions"
            />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading
              sectionLabel="Start Enrolment"
              line1="Admission"
              line2="Enquiry"
            />
          </div>
          <form onSubmit={handleSubmit} className="lg:col-span-8 flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Parent Name</span>
                <input
                  type="text"
                  required
                  value={formState.parentName}
                  onChange={(e) => setFormState({ ...formState, parentName: e.target.value })}
                  placeholder="Parent / Guardian name"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Child Name</span>
                <input
                  type="text"
                  required
                  value={formState.childName}
                  onChange={(e) => setFormState({ ...formState, childName: e.target.value })}
                  placeholder="Child's full name"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Class Applying For</span>
                <select
                  value={formState.classApplying}
                  onChange={(e) => setFormState({ ...formState, classApplying: e.target.value })}
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none bg-light-surface"
                >
                  <option>Balvatika</option>
                  <option>Class 1</option>
                  <option>Class 2</option>
                  <option>Class 3</option>
                  <option>Class 4</option>
                  <option>Class 5</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Phone (+91)</span>
                <input
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Email</span>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="parent@example.com"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Message</span>
              <textarea
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Any questions about timings, transport, or scholarships..."
                className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button type="submit" variant="primary">
                Submit Enquiry
              </Button>
              {submitted && (
                <span className="font-body text-body-md text-navy font-medium">
                  Enquiry received for {formState.childName || 'your child'} ({formState.classApplying}) — our
                  admissions desk will call you shortly.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};
