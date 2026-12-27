import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import type {
  InquiryMode,
  Language,
  PortfolioProject,
  ServiceId,
} from './types/portfolio';
import { translations } from './i18n/translations';
import { curatedProjects } from './data/portfolioData';
import { siteConfig } from './data/siteConfig';
import { loadAdobePortfolioFeed } from './services/adobePortfolio';
import { Navbar } from './components/Navbar';
import { MuseumHero } from './components/MuseumHero';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedComparisonSection } from './components/FeaturedComparisonSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ProcessAboutSection } from './components/ProcessAboutSection';
import { ContactFooter } from './components/ContactFooter';

const ProjectLightbox = lazy(() =>
  import('./components/ProjectLightbox').then((m) => ({ default: m.ProjectLightbox }))
);
const QuoteModal = lazy(() =>
  import('./components/QuoteModal').then((m) => ({ default: m.QuoteModal }))
);

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];

  const [projects, setProjects] = useState<PortfolioProject[]>(curatedProjects);
  const [adobePortfolioUrl, setAdobePortfolioUrl] = useState<string>(
    siteConfig.adobePortfolio.profileUrl
  );

  const [workFilter, setWorkFilter] = useState<ServiceId | 'all'>('all');
  const [activeLightbox, setActiveLightbox] = useState<PortfolioProject | null>(null);
  const [quoteModal, setQuoteModal] = useState<{
    open: boolean;
    mode: InquiryMode;
    prefillSubject?: string;
  }>({ open: false, mode: 'freelance' });

  // Sync document language, direction (RTL for Arabic), and title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  // Load Adobe Portfolio project entries quietly from public/data/adobe-portfolio.json
  useEffect(() => {
    const controller = new AbortController();
    loadAdobePortfolioFeed(controller.signal).then((feed) => {
      if (controller.signal.aborted) return;
      setProjects(feed.projects);
      setAdobePortfolioUrl(feed.adobePortfolioUrl);
    });
    return () => controller.abort();
  }, []);

  // Desktop-only silky smooth wheel scrolling (mobile uses crisp native touch physics)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const lenis = new Lenis({
      duration: 0.78,
      easing: (x) => 1 - Math.pow(1 - x, 3.2),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleNavigateLightbox = (direction: 'prev' | 'next') => {
    if (!activeLightbox) return;
    const idx = projects.findIndex((item) => item.id === activeLightbox.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % projects.length
        : (idx - 1 + projects.length) % projects.length;
    setActiveLightbox(projects[nextIdx]);
  };

  const openQuote = (mode: InquiryMode = 'freelance', prefillSubject?: string) => {
    setQuoteModal({ open: true, mode, prefillSubject });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#0b1522] text-[#ebe5d8]">
      <Navbar
        lang={lang}
        t={t}
        onChangeLang={setLang}
        onOpenQuote={(mode) => openQuote(mode ?? 'freelance')}
      />

      <main className="relative overflow-x-clip">
        <MuseumHero
          lang={lang}
          t={t}
          onExploreServices={() => scrollToSection('services')}
          onViewBeforeAfter={() => scrollToSection('before-after')}
        />

        <ServicesSection
          lang={lang}
          t={t}
          onSelectServiceFilter={(id) => {
            setWorkFilter(id);
            scrollToSection('work');
          }}
          onBookService={(serviceTitle) => openQuote('freelance', serviceTitle)}
        />

        <FeaturedComparisonSection
          lang={lang}
          t={t}
          projects={projects}
          onInspectProject={(project) => setActiveLightbox(project)}
        />

        <SelectedWorkSection
          lang={lang}
          t={t}
          projects={projects}
          adobePortfolioUrl={adobePortfolioUrl}
          activeFilter={workFilter}
          onFilterChange={setWorkFilter}
          onOpenProject={(project) => setActiveLightbox(project)}
        />

        <ProcessAboutSection
          lang={lang}
          t={t}
          onOpenQuote={(mode) => openQuote(mode)}
        />
      </main>

      <ContactFooter
        lang={lang}
        t={t}
        onOpenQuote={(mode) => openQuote(mode)}
      />

      <Suspense fallback={null}>
        {activeLightbox && (
          <ProjectLightbox
            project={activeLightbox}
            lang={lang}
            t={t}
            onClose={() => setActiveLightbox(null)}
            onNavigate={handleNavigateLightbox}
            onInquireSimilar={(project) => {
              setActiveLightbox(null);
              openQuote('freelance', project.title[lang]);
            }}
          />
        )}

        {quoteModal.open && (
          <QuoteModal
            open={quoteModal.open}
            initialMode={quoteModal.mode}
            prefillSubject={quoteModal.prefillSubject}
            lang={lang}
            t={t}
            onClose={() => setQuoteModal((prev) => ({ ...prev, open: false }))}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;
