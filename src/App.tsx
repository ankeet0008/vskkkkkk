/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SmoothScrollProvider } from './components/SmoothScroll';
import { PageTransition } from './components/PageTransition';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';

import { HomePage } from './pages/HomePage';
import { LearningClassesPage } from './pages/LearningClassesPage';
import { HealthWellbeingPage } from './pages/HealthWellbeingPage';
import { SkillsActivitiesPage } from './pages/SkillsActivitiesPage';
import { SafetyPreparednessPage } from './pages/SafetyPreparednessPage';
import { HeritageValuesPage } from './pages/HeritageValuesPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { OurPartnersPage } from './pages/OurPartnersPage';
import { ImpactPage } from './pages/ImpactPage';
import { InsightsPage } from './pages/InsightsPage';
import { InsightArticlePage } from './pages/InsightArticlePage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPoliciesPage } from './pages/LegalPoliciesPage';

const AppShell: React.FC = () => {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Preloader onHeroReady={() => setHeroReady(true)} />
      <Header />
      <div className="flex-1">
        <PageTransition>
          {(displayLocation) => (
            <Routes location={displayLocation}>
              <Route path="/" element={<HomePage heroReady={heroReady} />} />
              <Route path="/learning" element={<LearningClassesPage />} />
              <Route path="/health" element={<HealthWellbeingPage />} />
              <Route path="/activities" element={<SkillsActivitiesPage />} />
              <Route path="/safety" element={<SafetyPreparednessPage />} />
              <Route path="/heritage" element={<HeritageValuesPage />} />
              <Route path="/about" element={<OurStoryPage />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              <Route path="/partners" element={<OurPartnersPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/:slug" element={<InsightArticlePage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/legal/:type" element={<LegalPoliciesPage />} />
              <Route path="/legal" element={<Navigate to="/legal/privacy" replace />} />
              <Route path="*" element={<HomePage heroReady={heroReady} />} />
            </Routes>
          )}
        </PageTransition>
      </div>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <AppShell />
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
