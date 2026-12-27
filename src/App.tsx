import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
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
import { scrollToSectionId } from './utils/dom';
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

const LANG_STORAGE_KEY = 'starryart:lang';
const SUPPORTED_LANGS: readonly Language[] = ['en', 'ar', 'de'];

function isLanguage(value: string | null): value is Language {
  return value !== null && (SUPPORTED_LANGS as readonly string[]).includes(value);
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang');
    if (isLanguage(paramLang)) return paramLang;
  } catch {
    // Ignore malformed query strings.
  }
  try {
    const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLanguage(storedLang)) return storedLang;
  } catch {
    // Ignore storage access restrictions.
  }
  return 'en';
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const t = translations[lang];

  const [projects, setProjects] = useState<PortfolioProject[]>(curatedProjects);
  const [adobePortfolioUrl, setAdobePortfolioUrl] = useState<string>(
    siteConfig.adobePortfolio.profileUrl
  );

  const [workFilter, setWorkFilter] = useState<ServiceId | 'all'>('all');
  const [lightboxState, setLightboxState] = useState<{
    projectId: string;
    context: 'featured' | 'work';
  } | null>(null);
  const [quoteModal, setQuoteModal] = useState<{
    open: boolean;
    mode: InquiryMode;
    prefillCategory?: ServiceId;
    prefillSubject?: string;
  }>({ open: false, mode: 'freelance' });

  // Sync document language, direction (RTL for Arabic), title, meta description, and persistence
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description);

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write restrictions.
    }

    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang') && url.searchParams.get('lang') !== lang) {
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // Ignore history API restrictions.
    }
  }, [lang, t.meta.title, t.meta.description]);

  // Load Adobe Portfolio project entries quietly from public/data/adobe-portfolio.json
  useEffect(() => {
    let cancelled = false;
    loadAdobePortfolioFeed().then((feed) => {
      if (cancelled) return;
      setProjects(feed.projects);
      setAdobePortfolioUrl(feed.adobePortfolioUrl);
    });
    return () => {
      cancelled = true;
    };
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

  const featuredProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured).slice(0, 4);
    return featured.length > 0 ? featured : projects.slice(0, 4);
  }, [projects]);

  const filteredWorkProjects = useMemo(
    () =>
      workFilter === 'all'
        ? projects
        : projects.filter((project) => project.category === workFilter),
    [projects, workFilter]
  );

  const lightboxList = useMemo(() => {
    if (!lightboxState) return [];
    return lightboxState.context === 'featured'
      ? featuredProjects
      : filteredWorkProjects;
  }, [lightboxState, featuredProjects, filteredWorkProjects]);

  const activeLightboxIndex = lightboxState
    ? lightboxList.findIndex((item) => item.id === lightboxState.projectId)
    : -1;

  const activeLightbox =
    activeLightboxIndex >= 0 ? lightboxList[activeLightboxIndex] : null;

  const handleNavigateLightbox = (direction: 'prev' | 'next') => {
    if (!lightboxState || lightboxList.length <= 1 || activeLightboxIndex === -1) return;
    const nextIdx =
      direction === 'next'
        ? (activeLightboxIndex + 1) % lightboxList.length
        : (activeLightboxIndex - 1 + lightboxList.length) % lightboxList.length;
    setLightboxState({
      ...lightboxState,
      projectId: lightboxList[nextIdx].id,
    });
  };

  const openLightbox = (project: PortfolioProject, context: 'featured' | 'work') => {
    setLightboxState({ projectId: project.id, context });
  };

  const openQuote = (
    mode: InquiryMode = 'freelance',
    prefillCategory?: ServiceId,
    prefillSubject?: string
  ) => {
    setQuoteModal({ open: true, mode, prefillCategory, prefillSubject });
  };

  return (
    <div className="min-h-screen bg-[#0b1522] text-[#ebe5d8]">
      <a
        href="#main-content"
        className="skip-link inline-flex min-h-[44px] items-center rounded-[4px] bg-[#d8b25a] px-4 py-3 text-sm font-semibold text-[#0b1522] shadow-lg"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar
        lang={lang}
        t={t}
        onChangeLang={setLang}
        onOpenQuote={(mode) => openQuote(mode ?? 'freelance')}
      />

      <main id="main-content" tabIndex={-1} className="relative overflow-x-clip outline-none">
        <MuseumHero
          lang={lang}
          t={t}
          featuredProjects={featuredProjects}
          onInspectProject={(project) => openLightbox(project, 'featured')}
          onExploreServices={() => scrollToSectionId('services')}
          onViewBeforeAfter={() => scrollToSectionId('before-after')}
          onOpenQuote={() => openQuote('freelance')}
          onOpenRemoteRole={() => openQuote('remote')}
        />

        <ServicesSection
          lang={lang}
          t={t}
          onSelectServiceFilter={(id) => {
            setWorkFilter(id);
            scrollToSectionId('work');
          }}
          onBookService={(serviceId) => openQuote('freelance', serviceId)}
        />

        <FeaturedComparisonSection
          lang={lang}
          t={t}
          projects={projects}
          onInspectProject={(project) => openLightbox(project, 'featured')}
        />

        <SelectedWorkSection
          lang={lang}
          t={t}
          projects={projects}
          adobePortfolioUrl={adobePortfolioUrl}
          activeFilter={workFilter}
          onFilterChange={setWorkFilter}
          onOpenProject={(project) => openLightbox(project, 'work')}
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
            platePosition={activeLightboxIndex + 1}
            plateTotal={lightboxList.length}
            lang={lang}
            t={t}
            onClose={() => setLightboxState(null)}
            onNavigate={lightboxList.length > 1 ? handleNavigateLightbox : undefined}
            onInquireSimilar={(project) => {
              setLightboxState(null);
              openQuote('freelance', project.category, project.title[lang]);
            }}
          />
        )}

        {quoteModal.open && (
          <QuoteModal
            open={quoteModal.open}
            initialMode={quoteModal.mode}
            prefillCategory={quoteModal.prefillCategory}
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
