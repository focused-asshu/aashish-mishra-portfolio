/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Splash } from './components/Splash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#E4E4E4] text-[#111111] relative selection:bg-[#75C5DE] selection:text-[#111111]">
      {/* Splash Screen Animation */}
      <Splash />

      {/* Fixed Navigation & Mobile Drawer */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Hero Section (Vision Reveal Voxel Ninja) */}
      <Hero />

      {/* Portfolio Content Sections Below Hero */}
      <WorkSection />
      <AboutSection />
      <SkillsSection />
      <CredentialsSection />
      <ContactSection onOpenResume={() => setIsResumeOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Resume Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
