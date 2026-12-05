/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, ThemeMode } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { QuizSection } from './components/QuizSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolchainSection } from './components/ToolchainSection';
import { NAV_ITEMS, ServiceInterest } from './data/portfolioData';

const THEME_ORDER: ThemeMode[] = ['light', 'dark', 'system'];
const STORAGE_KEY = 'crissassist_theme';

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
      if (saved && THEME_ORDER.includes(saved)) return saved;
    } catch {
      // Ignore storage access failures in restricted frames
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] =
    useState<ServiceInterest>('Technical Support');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  // Sync dark mode class on <html> with system media query listener
  useEffect(() => {
    const htmlEl = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldUseDark =
        themeMode === 'dark' ||
        (themeMode === 'system' && mediaQuery.matches);
      htmlEl.classList.toggle('dark', shouldUseDark);
    };

    applyTheme();

    try {
      localStorage.setItem(STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors
    }

    const handleSystemChange = () => {
      if (themeMode === 'system') applyTheme();
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [themeMode]);

  // Scroll-spy for top navbar active state
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleCycleTheme = () => {
    setThemeMode((prev) => {
      const nextIndex = (THEME_ORDER.indexOf(prev) + 1) % THEME_ORDER.length;
      return THEME_ORDER[nextIndex];
    });
  };

  const handleApplyQuizRecommendation = (
    service: ServiceInterest,
    packageTitle: string,
  ) => {
    setSelectedService(service);
    setPrefilledMessage(
      `Hi CrissAssist, I completed the Client-Fit Assessment and was matched with "${packageTitle}". I'd love to discuss scope and next steps.`,
    );
  };

  return (
    <div className="relative isolate min-h-screen text-on-background selection:bg-primary-container selection:text-secondary">
      {/* Global Page Background Image */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-background"
      >
        <img
          src="./assets/aistudio/image_c0c4adba.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-100 dark:opacity-20 transition-opacity duration-300"
        />
        <div className="hidden dark:block absolute inset-0 bg-[#0f1821]/78" />
      </div>

      <div className="relative z-10">
        <Navbar
          themeMode={themeMode}
          onCycleTheme={handleCycleTheme}
          activeSection={activeSection}
        />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectService={setSelectedService} />
          <ProcessSection />
          <ToolchainSection />
          <QuizSection onApplyRecommendation={handleApplyQuizRecommendation} />
          <ContactSection
            selectedService={selectedService}
            onChangeService={setSelectedService}
            prefilledMessage={prefilledMessage}
          />
        </main>
        <Footer />
      </div>
    </div>
  );
}
