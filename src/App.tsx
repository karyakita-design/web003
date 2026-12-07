import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_ITEMS, SeatingAreaId } from './data/nomaData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ExperienceSection } from './components/ExperienceSection';
import { MenuSection } from './components/MenuSection';
import { MomentInNatureSection } from './components/MomentInNatureSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedSeatingArea, setSelectedSeatingArea] =
    useState<SeatingAreaId>('Open Garden');

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectSeatingArea = useCallback(
    (area: SeatingAreaId) => {
      setSelectedSeatingArea(area);
      scrollToSection('reservation');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'reservation'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (NAV_ITEMS.some((item) => item.id === id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F7F5] text-[#171C18]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#243E2C] focus:px-4 focus:py-2 focus:text-xs focus:text-[#FCFDFB]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onReserveClick={() => scrollToSection('reservation')}
        />

        <main id="main-content">
          <HeroSection
            onExploreSpace={() => scrollToSection('experience')}
            onReserveTable={() => scrollToSection('reservation')}
          />

          <PhilosophySection />

          <ExperienceSection onSelectSeatingArea={handleSelectSeatingArea} />

          <MenuSection onReserveClick={() => scrollToSection('reservation')} />

          <MomentInNatureSection />

          <GallerySection />

          <ReservationSection
            preferredArea={selectedSeatingArea}
            onAreaChange={setSelectedSeatingArea}
          />

          <LocationSection />
        </main>

        <Footer
          onNavigate={scrollToSection}
          onReserveClick={() => scrollToSection('reservation')}
        />
      </div>
    </MotionConfig>
  );
}
