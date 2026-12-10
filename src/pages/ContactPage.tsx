import React from 'react';
import { Link } from 'react-router-dom';
import { SCHOOL_INFO } from '../data/schoolData';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { ContactForm } from '../components/ContactForm';

export const ContactPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="Reach Us"
            line1="Get in touch"
            line2="With us"
            as="h1"
            size="display-lg"
          />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left: School Office Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div>
              <span className="font-label text-label-sm uppercase text-navy">School Office</span>
              <p className="font-body text-body-lg text-body-grey mt-2">
                {SCHOOL_INFO.addressLines[0]}
                <br />
                {SCHOOL_INFO.addressLines[1]}
                <br />
                {SCHOOL_INFO.addressLines[2]}
              </p>
            </div>
            <div className="border-t border-divider pt-gutter-lg flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-navy">Direct Contact</span>
              <p className="font-body text-body-md text-body-grey">Email: {SCHOOL_INFO.email}</p>
              <p className="font-body text-body-md text-body-grey">Phone: {SCHOOL_INFO.phone}</p>
              <p className="font-body text-body-md text-body-grey">
                Office Hours: {SCHOOL_INFO.officeHours}
              </p>
            </div>
            <div className="border-t border-divider pt-gutter-lg flex flex-wrap items-center gap-gutter-md font-label text-label-sm uppercase text-navy">
              <Link to="/partners" className="hover:underline">
                Community Voices
              </Link>
              <Link to="/insights" className="hover:underline">
                Campus Events
              </Link>
              <Link to="/resources" className="hover:underline">
                Circulars
              </Link>
            </div>
          </div>

          {/* Right: Animated ContactForm */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="bg-light-surface border border-divider rounded-sm p-gutter-md lg:p-gutter-lg">
            <div className="w-full h-[260px] lg:h-[300px] bg-light-surface-container rounded-sm overflow-hidden border border-divider">
              <svg viewBox="0 0 800 300" className="w-full h-full" aria-label="Campus Map Kuruda Bahanaga Balasore">
                <rect width="800" height="300" fill="#F0F2F5" />
                <path d="M0 180 Q240 140 480 170 T800 130" stroke="#C6C5D0" strokeWidth="10" fill="none" />
                <path d="M360 0 L410 300" stroke="#E4E1E6" strokeWidth="6" fill="none" />
                <circle cx="385" cy="162" r="14" fill="#C8F56A" stroke="#0B1440" strokeWidth="3" />
                <circle cx="385" cy="162" r="4" fill="#0B1440" />
                <text x="408" y="158" fontFamily="Montserrat, sans-serif" fontSize="14" fontWeight="600" fill="#0B1440">
                  Vivekananda ShikyaKendra
                </text>
                <text x="408" y="176" fontFamily="Commissioner, sans-serif" fontSize="12" fill="#46464F">
                  Kuruda, Bahanaga, Balasore, Odisha
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
