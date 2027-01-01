/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CompanyPurposeSection } from './components/CompanyPurposeSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InsightsSection } from './components/InsightsSection';
import { OfficeNetworkSection } from './components/OfficeNetworkSection';
import { CareersContactSection } from './components/CareersContactSection';
import { Footer } from './components/Footer';
import { ProjectModal, ArticleModal } from './components/DetailModals';
import { ProjectItem, InsightArticle, RegionalOffice } from './data/turnerData';

const TRACKED_SECTIONS = ['#company', '#services', '#projects', '#insights', '#careers'];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [selectedOffice, setSelectedOffice] = useState<RegionalOffice | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');

  const handleNavigate = useCallback((href: string) => {
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectOffice = useCallback((office: RegionalOffice) => {
    setSelectedOffice(office);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleScrollSpy = () => {
      const offset = 160;
      let current = '';
      for (const href of TRACKED_SECTIONS) {
        const el = document.getElementById(href.replace('#', ''));
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = href;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <CompanyPurposeSection onNavigate={handleNavigate} />
        <ServicesSection onNavigate={handleNavigate} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <InsightsSection onSelectArticle={setSelectedArticle} />
        <OfficeNetworkSection onSelectOffice={handleSelectOffice} />
        <CareersContactSection selectedOffice={selectedOffice} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContact={() => handleNavigate('#contact')}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
