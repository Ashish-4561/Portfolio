import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PlaceholderToast } from './components/PlaceholderToast';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import type { ProjectItem, SectionId } from './types/portfolio';

const OBSERVED_SECTIONS: SectionId[] = [
  'home',
  'about',
  'projects',
  'skills',
  'experience',
  'certifications',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(
    null
  );

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!placeholderNotice) return;
    const timer = window.setTimeout(() => setPlaceholderNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [placeholderNotice]);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    setActiveSection(sectionId);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handlePlaceholderNotice = useCallback((label: string) => {
    setPlaceholderNotice(label);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F8F6] text-[#252B28]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#477A65] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onPlaceholderNotice={handlePlaceholderNotice}
      />

      <main id="main-content">
        <Hero
          onNavigate={handleNavigate}
          onPlaceholderNotice={handlePlaceholderNotice}
        />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Experience />
        <Certifications />
        <Contact onPlaceholderNotice={handlePlaceholderNotice} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <PlaceholderToast
        label={placeholderNotice}
        onDismiss={() => setPlaceholderNotice(null)}
      />
    </div>
  );
}

export default App;
