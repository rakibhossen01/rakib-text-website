import {useCallback, useState} from 'react';
import {AboutExperience} from './components/AboutExperience';
import {ContactFooter} from './components/ContactFooter';
import {Hero} from './components/Hero';
import {MarqueeRibbon} from './components/MarqueeRibbon';
import {Navbar} from './components/Navbar';
import {ProjectLightbox} from './components/ProjectLightbox';
import {WorkSection} from './components/WorkSection';
import {PROJECTS, type ProjectItem} from './data/portfolio';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedIndex = selectedProjectId
    ? PROJECTS.findIndex((project) => project.id === selectedProjectId)
    : -1;
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedProjectId(null), []);

  const handlePrev = useCallback(() => {
    setSelectedProjectId((currentId) => {
      const idx = PROJECTS.findIndex((project) => project.id === currentId);
      const nextIdx = idx <= 0 ? PROJECTS.length - 1 : idx - 1;
      return PROJECTS[nextIdx].id;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedProjectId((currentId) => {
      const idx = PROJECTS.findIndex((project) => project.id === currentId);
      const nextIdx = idx < 0 || idx === PROJECTS.length - 1 ? 0 : idx + 1;
      return PROJECTS[nextIdx].id;
    });
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        <Hero />
        <MarqueeRibbon />
        <WorkSection onSelectProject={(project) => setSelectedProjectId(project.id)} />
        <AboutExperience />
      </main>

      <ContactFooter />

      <ProjectLightbox
        project={selectedProject}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
        currentIndex={selectedIndex}
        totalCount={PROJECTS.length}
      />
    </div>
  );
}
