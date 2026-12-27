import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, SlidersHorizontal } from 'lucide-react';
import type { Language, PortfolioProject } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { HERO_ARTWORK_SRC } from '../data/portfolioData';
import { scrollToSectionId } from '../utils/dom';
import { getResponsiveImageProps } from '../utils/image';
import { LivingStarryCanvas } from './LivingStarryCanvas';

interface MuseumHeroProps {
  lang: Language;
  t: Translations;
  onExploreServices: () => void;
  onViewBeforeAfter: () => void;
  onOpenQuote?: () => void;
  onOpenRemoteRole?: () => void;
  featuredProjects?: PortfolioProject[];
  onInspectProject?: (project: PortfolioProject) => void;
}

const MOTES = [
  { left: '28%', top: '26%', delay: '0s', size: 3 },
  { left: '42%', top: '19%', delay: '1.8s', size: 2.5 },
  { left: '53%', top: '31%', delay: '3.2s', size: 3 },
  { left: '64%', top: '24%', delay: '4.5s', size: 2 },
  { left: '36%', top: '42%', delay: '2.4s', size: 2.5 },
  { left: '59%', top: '46%', delay: '5.1s', size: 2 },
];

export function MuseumHero({
  lang,
  t,
  onExploreServices,
  onViewBeforeAfter,
  onOpenQuote,
  onOpenRemoteRole,
  featuredProjects,
  onInspectProject,
}: MuseumHeroProps) {
  const desktopSectionRef = useRef<HTMLElement>(null);
  const mobileSectionRef = useRef<HTMLElement>(null);
  // Direct DOM refs guarantee 60fps scroll choreography with zero stuck opacity
  // frames across instant scroll jumps, Lenis, mobile Safari, and Chromium.
  const deskFrameRef = useRef<HTMLDivElement>(null);
  const deskBezelRef = useRef<HTMLDivElement>(null);
  const deskCopyLayerRef = useRef<HTMLDivElement>(null);
  const deskCopyInnerRef = useRef<HTMLDivElement>(null);
  const deskScrimRef = useRef<HTMLDivElement>(null);
  const deskBottomScrimRef = useRef<HTMLDivElement>(null);
  const deskSpotlightRef = useRef<HTMLDivElement>(null);
  const deskRailRef = useRef<HTMLDivElement>(null);
  const deskMotesRef = useRef<HTMLDivElement>(null);
  const deskVignetteRef = useRef<HTMLDivElement>(null);
  const deskLampRef = useRef<HTMLDivElement>(null);
  const deskPlaqueRef = useRef<HTMLDivElement>(null);
  const deskCueRef = useRef<HTMLDivElement>(null);

  const mobGroupRef = useRef<HTMLDivElement>(null);
  const mobPaintRef = useRef<HTMLDivElement>(null);
  const mobFrameRef = useRef<HTMLDivElement>(null);
  const mobLampRef = useRef<HTMLDivElement>(null);
  const mobLampWrapRef = useRef<HTMLDivElement>(null);
  const mobFadeRef = useRef<HTMLDivElement>(null);
  const mobCopyRef = useRef<HTMLDivElement>(null);
  const mobCueRef = useRef<HTMLDivElement>(null);
  const mobPlaqueRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isPortraitLayout, setIsPortraitLayout] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 || (window.innerWidth < 1024 && window.innerHeight > window.innerWidth))
  );

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const proofItems = (featuredProjects ?? []).slice(0, 3);

  const handleQuote = () => {
    if (onOpenQuote) {
      onOpenQuote();
    } else {
      scrollToSectionId('contact');
    }
  };

  const handleRemoteRole = () => {
    if (onOpenRemoteRole) {
      onOpenRemoteRole();
    } else {
      scrollToSectionId('about');
    }
  };

  const renderProofStrip = (variant: 'desktop' | 'mobile' | 'reduced') => {
    if (proofItems.length === 0) return null;
    const isMobile = variant === 'mobile';
    const wrapperClass =
      variant === 'mobile'
        ? 'mt-2.5 flex items-center gap-3 border-t border-[#ebe5d8]/14 pt-2.5 [@media(max-height:700px)]:hidden'
        : variant === 'reduced'
          ? 'mt-5 flex flex-wrap items-center gap-3.5 border-t border-[#ebe5d8]/14 pt-4'
          : 'mt-4 flex items-center gap-3.5 border-t border-[#ebe5d8]/14 pt-3.5';

    return (
      <div className={wrapperClass}>
        <span className="shrink-0 text-[0.75rem] font-medium tracking-[0.02em] text-[#dce2ea]">
          {t.hero.proofStripLabel}
        </span>
        <div className={`flex items-center ${isMobile ? 'gap-2' : 'gap-2.5'}`}>
          {proofItems.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => (onInspectProject ? onInspectProject(project) : onViewBeforeAfter())}
              aria-label={project.title[lang]}
              className={`group relative aspect-[4/3] ${
                isMobile ? 'w-[60px]' : 'w-[72px]'
              } shrink-0 cursor-pointer overflow-hidden rounded-[3px] border border-[#ebe5d8]/24 bg-[#0b1522] transition-all hover:-translate-y-0.5 hover:border-[#e7c978] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c978]`}
            >
              <img
                {...getResponsiveImageProps(project.afterImage, '80px')}
                alt=""
                loading="eager"
                decoding="async"
                style={{ objectPosition: project.objectPosition }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
    );
  };

  useEffect(() => {
    const update = () => {
      setIsPortraitLayout(
        window.innerWidth < 768 || (window.innerWidth < 1024 && window.innerHeight > window.innerWidth)
      );
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const lerp = (a: number, b: number, tVal: number) => a + (b - a) * tVal;
    const range = (v: number, start: number, end: number) =>
      clamp01((v - start) / (end - start));

    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      if (isPortraitLayout) {
        const sec = mobileSectionRef.current;
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        const maxScroll = Math.max(1, sec.offsetHeight - window.innerHeight);
        const p = clamp01(-rect.top / maxScroll);

        const pScale = range(p, 0, 0.68);
        const paintScale = lerp(1, 0.85, pScale);
        if (mobPaintRef.current) {
          mobPaintRef.current.style.transform = `translate3d(0, 0px, 0) scale(${paintScale})`;
        }

        const vh = window.innerHeight;
        const paintH = mobPaintRef.current?.offsetHeight || (window.innerWidth * 9) / 16;
        const plaqueH = mobPlaqueRef.current?.offsetHeight || 168;
        const shrinkHalf = (paintH * (1 - 0.85)) / 2;
        const currentShrinkHalf = (paintH * (1 - paintScale)) / 2;
        const lampReach = 38;
        const framePad = 12;
        const compTop = shrinkHalf - lampReach * 0.85;
        const compBottom = paintH - shrinkHalf + framePad * 0.85 + 20 + plaqueH;
        const compH = compBottom - compTop;
        const safeTop = 92;
        const targetTop = Math.max(safeTop, safeTop + (vh - 20 - safeTop - compH) / 2);
        const targetGroupY = targetTop - (80 + compTop);
        const groupY = lerp(0, targetGroupY, pScale);
        if (mobGroupRef.current) {
          mobGroupRef.current.style.transform = `translate3d(0, ${groupY}px, 0)`;
        }

        const frameOp = range(p, 0.06, 0.42);
        if (mobFrameRef.current) mobFrameRef.current.style.opacity = String(frameOp);

        const lampOp = range(p, 0.18, 0.5);
        if (mobLampRef.current) mobLampRef.current.style.opacity = String(lampOp);
        if (mobLampWrapRef.current) mobLampWrapRef.current.style.opacity = String(lampOp);

        const copyFade = 1 - range(p, 0, 0.28);
        const copyY = lerp(0, 20, range(p, 0, 0.3));
        if (mobFadeRef.current) mobFadeRef.current.style.opacity = String(copyFade);
        if (mobCopyRef.current) {
          mobCopyRef.current.style.opacity = String(copyFade);
          mobCopyRef.current.style.transform = `translate3d(0, ${copyY}px, 0)`;
          mobCopyRef.current.style.pointerEvents = p > 0.25 ? 'none' : 'auto';
          mobCopyRef.current.style.visibility = p > 0.28 ? 'hidden' : 'visible';
        }

        const cueOp = 1 - range(p, 0, 0.14);
        if (mobCueRef.current) mobCueRef.current.style.opacity = String(cueOp);

        const plaqueT = range(p, 0.34, 0.66);
        const plaqueAnchorY = -currentShrinkHalf + framePad * paintScale;
        const plaqueY = lerp(plaqueAnchorY + 14, plaqueAnchorY, plaqueT);
        if (mobPlaqueRef.current) {
          mobPlaqueRef.current.style.opacity = String(plaqueT);
          mobPlaqueRef.current.style.transform = `translate3d(0, ${plaqueY}px, 0)`;
          mobPlaqueRef.current.style.pointerEvents = p > 0.34 ? 'auto' : 'none';
          mobPlaqueRef.current.style.visibility = p > 0.34 ? 'visible' : 'hidden';
        }
        return;
      }

      const sec = desktopSectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const maxScroll = Math.max(1, sec.offsetHeight - window.innerHeight);
      const p = clamp01(-rect.top / maxScroll);

      const zoomT = range(p, 0, 0.68);
      const frameScale = lerp(1.02, 0.46, zoomT);
      const frameY = lerp(0, -3, zoomT);
      if (deskFrameRef.current) {
        deskFrameRef.current.style.transform = `translate3d(0, ${frameY}%, 0) scale(${frameScale})`;
      }

      const bezelOp = range(p, 0.06, 0.34);
      if (deskBezelRef.current) deskBezelRef.current.style.opacity = String(bezelOp);

      const copyOp = 1 - range(p, 0, 0.25);
      const copyY = lerp(0, -40, range(p, 0, 0.28));
      if (deskCopyLayerRef.current) {
        deskCopyLayerRef.current.style.opacity = String(copyOp);
        deskCopyLayerRef.current.style.transform = `translate3d(0, ${copyY}px, 0)`;
      }
      if (deskCopyInnerRef.current) {
        deskCopyInnerRef.current.style.pointerEvents = p > 0.22 ? 'none' : 'auto';
        deskCopyInnerRef.current.style.visibility = p > 0.25 ? 'hidden' : 'visible';
      }

      const scrimOp = lerp(1, 0.08, range(p, 0, 0.32));
      if (deskScrimRef.current) deskScrimRef.current.style.opacity = String(scrimOp);
      if (deskBottomScrimRef.current) deskBottomScrimRef.current.style.opacity = String(scrimOp);

      const spotOp = range(p, 0.14, 0.54);
      if (deskSpotlightRef.current) deskSpotlightRef.current.style.opacity = String(spotOp);
      if (deskRailRef.current) deskRailRef.current.style.opacity = String(spotOp);
      if (deskMotesRef.current) deskMotesRef.current.style.opacity = String(spotOp);
      if (deskVignetteRef.current) deskVignetteRef.current.style.opacity = String(spotOp);

      const lampOp = range(p, 0.22, 0.52);
      const lampY = lerp(-22, 0, range(p, 0.2, 0.52));
      if (deskLampRef.current) {
        deskLampRef.current.style.opacity = String(lampOp);
        deskLampRef.current.style.transform = `translate3d(-50%, ${lampY}px, 0)`;
      }

      const cueOp = 1 - range(p, 0, 0.14);
      if (deskCueRef.current) deskCueRef.current.style.opacity = String(cueOp);

      const plaqueOp = range(p, 0.34, 0.66);
      const plaqueY = lerp(20, 0, plaqueOp);
      if (deskPlaqueRef.current) {
        deskPlaqueRef.current.style.opacity = String(plaqueOp);
        deskPlaqueRef.current.style.transform = `translate3d(-50%, ${plaqueY}px, 0)`;
        deskPlaqueRef.current.style.pointerEvents = p > 0.34 ? 'auto' : 'none';
        deskPlaqueRef.current.style.visibility = p > 0.34 ? 'visible' : 'hidden';
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(applyProgress);
    };

    applyProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [prefersReducedMotion, isPortraitLayout]);

  if (prefersReducedMotion) {
    return (
      <section
        id="home"
        className="museum-wall relative px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16 lg:px-10"
      >
        <div className="museum-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="text-start lg:col-span-5">
              <h1
                dir={isRtl ? 'ltr' : undefined}
                className="font-latin-display brush-underline text-balance text-5xl font-medium tracking-[-0.02em] text-[#f4efe4] sm:text-6xl xl:text-[4.25rem]"
              >
                {t.hero.headline}
              </h1>
              <p className="mt-5 text-balance font-display text-xl font-medium text-[#ebe5d8]">
                {t.hero.subtitle}
              </p>
              <p className="mt-3 max-w-[56ch] text-pretty text-[0.96rem] leading-relaxed text-[#c6cdd7]">
                {t.hero.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onViewBeforeAfter}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-6 py-3 text-sm font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#ebe5d8]/28 bg-[#0b1522]/60 px-6 py-3 text-sm font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleRemoteRole}
                className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[0.86rem] text-[#dce2ea] underline decoration-[#d8b25a]/60 underline-offset-4 transition-colors hover:text-[#e7c978] hover:decoration-[#e7c978]"
              >
                <span>{t.hero.hireLink}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
              </button>
              {renderProofStrip('reduced')}
            </div>

            <div className="lg:col-span-7">
              <div className="gilt-frame-outer rounded-[4px] p-2.5 sm:p-4">
                <div className="gilt-frame-ridge p-1.5 sm:p-2.5">
                  <div className="gilt-frame-liner p-1 sm:p-1.5">
                    <div className="aspect-[16/9] w-full">
                      <LivingStarryCanvas
                        src={HERO_ARTWORK_SRC}
                        alt={t.hero.artworkAlt}
                        isRtl={isRtl}
                        mirrorInRtl={false}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="museum-plaque mx-auto mt-5 max-w-2xl rounded-[6px] px-5 py-3.5 text-center">
                <p className="font-display text-lg text-[#eed691]">{t.hero.plaqueTitle}</p>
                <p className="mt-0.5 text-[0.75rem] text-[#c7cfda]">{t.hero.plaqueMeta}</p>
                <p className="mt-2 inline-flex items-center gap-2 text-[0.75rem] text-[#e7c978]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e7c978]" aria-hidden="true" />
                  {t.hero.availabilityBadge}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
                  <button
                    type="button"
                    onClick={onViewBeforeAfter}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-4 py-2 text-[0.8rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.hero.plaqueBeforeAfterCta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQuote}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#ebe5d8]/28 bg-[#0b1522]/70 px-4 py-2 text-[0.8rem] font-medium text-[#f2ece0] transition-colors hover:border-[#d8b25a]"
                  >
                    <span>{t.hero.plaqueQuoteCta}</span>
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoteRole}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2.5 text-[0.78rem] font-medium text-[#e5eaf0] underline decoration-[#d8b25a]/60 underline-offset-4 transition-colors hover:text-[#e7c978] hover:decoration-[#e7c978]"
                  >
                    <span>{t.hero.plaqueRemoteCta}</span>
                    <ArrowIcon className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Mobile & portrait tablet: entire living 16:9 Starry Night fits uncropped, then zooms into centered museum frame + plaque
  if (isPortraitLayout) {
    return (
      <section
        id="home"
        ref={mobileSectionRef}
        className="relative z-0 isolate h-[140svh] w-full bg-[#070e18]"
      >
        <div className="museum-wall sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={mobLampRef}
            style={{ opacity: 0 }}
            aria-hidden="true"
            className="museum-spotlight pointer-events-none absolute inset-0"
          />

          {/* Centered museum composition: brass lamp + gilt-framed painting + plaque directly underneath */}
          <div
            ref={mobGroupRef}
            style={{ transform: 'translate3d(0, 0px, 0)' }}
            className="absolute inset-x-0 top-[80px] z-10 flex flex-col items-center will-change-transform"
          >
            {/* Full 16:9 living painting zooming smoothly into gold frame */}
            <div
              ref={mobPaintRef}
              style={{ transform: 'translate3d(0, 0px, 0) scale(1)' }}
              className="relative w-full will-change-transform transform-gpu"
            >
              {/* Brass picture light anchored directly above the gilt frame */}
              <div
                ref={mobLampWrapRef}
                style={{ opacity: 0 }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-[38px] left-1/2 flex -translate-x-1/2 flex-col items-center"
              >
                <div className="h-2 w-[2px] bg-gradient-to-b from-[#6e521d] to-[#d8b25a]" />
                <div className="brass-lamp-bar h-2 w-24 rounded-full" />
                <div className="h-2.5 w-36 rounded-b-full bg-gradient-to-b from-[#f3d485]/35 to-transparent" />
              </div>

              <div
                ref={mobFrameRef}
                style={{ opacity: 0 }}
                aria-hidden="true"
                className="gilt-frame-outer pointer-events-none absolute inset-[-12px] rounded-[4px]"
              >
                <div className="gilt-frame-ridge h-full w-full p-[7px]">
                  <div className="gilt-frame-liner h-full w-full border border-[#d8b25a]/45" />
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full">
                <LivingStarryCanvas
                  src={HERO_ARTWORK_SRC}
                  alt={t.hero.artworkAlt}
                  isRtl={isRtl}
                  mirrorInRtl={false}
                />
                <div
                  ref={mobFadeRef}
                  style={{ opacity: 1 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1522] via-[#0b1522]/65 to-transparent"
                />
              </div>
            </div>

            {/* Engraved brushed-brass plaque anchored right below the framed painting */}
            <div
              ref={mobPlaqueRef}
              style={{
                opacity: 0,
                transform: 'translate3d(0, 14px, 0)',
                pointerEvents: 'none',
                visibility: 'hidden',
              }}
              className="museum-plaque mt-5 w-[calc(100%-2.5rem)] max-w-md rounded-[6px] px-4 py-3 text-center will-change-transform"
            >
              <p className="font-display text-[1.08rem] font-medium leading-tight text-[#eed691]">
                {t.hero.plaqueTitle}
              </p>
              <p className="mt-0.5 text-[0.75rem] text-[#cbd3de]">{t.hero.plaqueMeta}</p>
              <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#d8b25a]/35 bg-[#d8b25a]/10 px-2.5 py-0.5 text-[0.75rem] font-medium text-[#f0d894]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e7c978]" aria-hidden="true" />
                <span>{t.hero.availabilityBadge}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <button
                  type="button"
                  onClick={onViewBeforeAfter}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#d8b25a] px-4 py-2 text-[0.78rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.plaqueBeforeAfterCta}</span>
                </button>
                <button
                  type="button"
                  onClick={handleQuote}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#ebe5d8]/30 bg-[#0b1522]/75 px-4 py-2 text-[0.78rem] font-medium text-[#f2ece0] transition-colors hover:border-[#d8b25a]"
                >
                  <span>{t.hero.plaqueQuoteCta}</span>
                  <ArrowIcon className="h-3.5 w-3.5 text-[#e7c978]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleRemoteRole}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2.5 text-[0.76rem] font-medium text-[#e5eaf0] underline decoration-[#d8b25a]/60 underline-offset-4 transition-colors hover:text-[#e7c978] hover:decoration-[#e7c978]"
                >
                  <span>{t.hero.plaqueRemoteCta}</span>
                  <ArrowIcon className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile/tablet hero copy — sits cleanly under the unscaled 16:9 painting */}
          <div
            ref={mobCopyRef}
            style={{
              opacity: 1,
              transform: 'translate3d(0, 0px, 0)',
              pointerEvents: 'auto',
              visibility: 'visible',
            }}
            className="absolute inset-x-0 top-[calc(80px+56.25vw)] bottom-3 z-20 mx-auto flex w-full max-w-2xl flex-col justify-between px-5 pt-2.5 pb-1 text-start sm:px-10 sm:pt-5 [@media(max-height:700px)]:pt-2"
          >
            <div>
              <h1
                dir={isRtl ? 'ltr' : undefined}
                className="font-latin-display brush-underline text-balance text-[2.4rem] font-medium leading-[0.98] tracking-[-0.02em] text-[#f5f0e6] sm:text-[3.4rem] [@media(max-height:700px)]:text-[2.15rem]"
              >
                {t.hero.headline}
              </h1>
              <p className="mt-3.5 text-balance font-display text-[1.14rem] font-medium leading-snug text-[#f2ece0] sm:mt-4 sm:text-[1.45rem] [@media(max-height:700px)]:mt-2.5 [@media(max-height:700px)]:text-[1.06rem]">
                {t.hero.subtitle}
              </p>
              <p className="mt-1.5 text-pretty text-[0.84rem] leading-relaxed text-[#c6ced9] sm:mt-2 sm:text-[0.94rem] [@media(max-height:700px)]:mt-1 [@media(max-height:700px)]:text-[0.8rem] [@media(max-height:700px)]:leading-[1.45]">
                {t.hero.description}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:mt-5 [@media(max-height:700px)]:mt-2.5">
                <button
                  type="button"
                  onClick={onViewBeforeAfter}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-5 py-2.5 text-[0.82rem] font-semibold text-[#0b1522] shadow-[0_10px_24px_rgba(5,10,18,0.45)]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#ebe5d8]/32 bg-[#0b1522]/78 px-5 py-2.5 text-[0.82rem] font-medium text-[#f2ece0]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowIcon className="h-4 w-4 text-[#e7c978]" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleRemoteRole}
                className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[0.8rem] text-[#dce2ea] underline decoration-[#d8b25a]/60 underline-offset-4 transition-colors hover:text-[#e7c978]"
              >
                <span>{t.hero.hireLink}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
              </button>
              {renderProofStrip('mobile')}
            </div>

            <div
              ref={mobCueRef}
              style={{ opacity: 1 }}
              aria-hidden="true"
              className="pointer-events-none flex flex-col items-center gap-1 pt-1 [@media(max-height:700px)]:hidden"
            >
              <span className="whitespace-nowrap rounded-full border border-[#ebe5d8]/14 bg-[#070e18]/75 px-3 py-1 text-[0.75rem] text-[#e5eaf0]">
                {t.hero.scrollCue}
              </span>
              <ChevronDown className="scroll-cue-drift h-3.5 w-3.5 text-[#e7c978] motion-reduce:animate-none" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Desktop & landscape tablet museum zoom-out stage
  return (
    <section
      id="home"
      ref={desktopSectionRef}
      className="relative z-0 isolate h-[135vh] w-full bg-[#070e18]"
    >
      <div className="museum-wall sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        {/* Horizontal museum picture rail */}
        <div
          ref={deskRailRef}
          style={{ opacity: 0 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[94px] h-px bg-gradient-to-r from-transparent via-[#d8b25a]/28 to-transparent"
        />

        {/* Warm overhead spotlight cone */}
        <div
          ref={deskSpotlightRef}
          style={{ opacity: 0 }}
          aria-hidden="true"
          className="museum-spotlight pointer-events-none absolute inset-0"
        />

        {/* Subtle drifting golden spotlight dust motes */}
        <div
          ref={deskMotesRef}
          style={{ opacity: 0 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {MOTES.map((mote, i) => (
            <span
              key={i}
              className="spotlight-mote absolute rounded-full bg-[#f4d786]"
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                animationDelay: mote.delay,
              }}
            />
          ))}
        </div>

        {/* Quiet gallery wall edge vignette */}
        <div
          ref={deskVignetteRef}
          style={{ opacity: 0 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b1522] to-transparent" />
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050a12]/70 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050a12]/70 to-transparent" />
        </div>

        {/* Overhead brass picture light bar */}
        <div
          ref={deskLampRef}
          style={{ opacity: 0, transform: 'translate3d(-50%, -22px, 0)' }}
          aria-hidden="true"
          className="pointer-events-none absolute top-[94px] left-1/2 z-20 flex flex-col items-center will-change-transform"
        >
          <div className="h-2.5 w-[2px] bg-gradient-to-b from-[#6e521d] to-[#d8b25a]" />
          <div className="brass-lamp-bar h-3 w-44 rounded-full lg:w-52" />
          <div className="mt-0.5 h-6 w-64 rounded-b-full bg-gradient-to-b from-[#f3d485]/30 via-[#d8b25a]/10 to-transparent lg:w-72" />
        </div>

        {/* Zooming Living Painting & Ornate Museum Frame */}
        <div
          ref={deskFrameRef}
          style={{ transform: 'translate3d(0, 0%, 0) scale(1.02)' }}
          className="relative z-10 flex h-full w-full items-center justify-center will-change-transform transform-gpu"
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <div
              ref={deskBezelRef}
              style={{ opacity: 0 }}
              aria-hidden="true"
              className="gilt-frame-outer pointer-events-none absolute inset-[-36px] rounded-[4px] lg:inset-[-44px]"
            >
              <div className="gilt-frame-ridge h-full w-full p-[18px] lg:p-[22px]">
                <div className="gilt-frame-liner h-full w-full border border-[#d8b25a]/45" />
              </div>
            </div>

            <div className="relative h-full w-full">
              <LivingStarryCanvas
                src={HERO_ARTWORK_SRC}
                alt={t.hero.artworkAlt}
                isRtl={isRtl}
                mirrorInRtl={true}
              />

              <div
                ref={deskScrimRef}
                style={{ opacity: 1 }}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  isRtl
                    ? 'bg-gradient-to-l from-[#070f1b]/92 via-[#0a1626]/62 to-transparent'
                    : 'bg-gradient-to-r from-[#070f1b]/92 via-[#0a1626]/62 to-transparent'
                }`}
              />
              <div
                ref={deskBottomScrimRef}
                style={{ opacity: 1 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0b1522]/85 via-[#0b1522]/28 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Hero Typography Overlay */}
        <div
          ref={deskCopyLayerRef}
          style={{ opacity: 1, transform: 'translate3d(0, 0px, 0)' }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center will-change-transform"
        >
          <div className="mx-auto w-full max-w-7xl px-8 pt-16 lg:px-10">
            <div
              ref={deskCopyInnerRef}
              style={{ pointerEvents: 'auto', visibility: 'visible' }}
              className="max-w-xl text-start"
            >
              <h1
                dir={isRtl ? 'ltr' : undefined}
                className="font-latin-display brush-underline text-balance text-[4.6rem] font-medium leading-[0.98] tracking-[-0.025em] text-[#f5f0e6] drop-shadow-[0_6px_26px_rgba(3,7,14,0.65)] lg:text-[5.75rem]"
              >
                {t.hero.headline}
              </h1>

              <p className="mt-7 text-balance font-display text-[1.65rem] font-medium leading-snug text-[#f2ece0] drop-shadow-[0_3px_14px_rgba(3,7,14,0.75)] lg:text-[1.75rem]">
                {t.hero.subtitle}
              </p>

              <p className="mt-3 max-w-[46ch] text-pretty text-[1rem] leading-relaxed text-[#dce2ea] drop-shadow-[0_2px_12px_rgba(3,7,14,0.85)]">
                {t.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onViewBeforeAfter}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full bg-[#d8b25a] px-6 py-3 text-[0.88rem] font-semibold text-[#0b1522] shadow-[0_10px_28px_rgba(5,10,18,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#e8ca7a]"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#ebe5d8]/36 bg-[#0b1522]/65 px-6 py-3 text-[0.88rem] font-medium text-[#f2ece0] transition-all hover:-translate-y-0.5 hover:border-[#e7c978] hover:bg-[#122236]/85"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowIcon className="h-4 w-4 text-[#e7c978]" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleRemoteRole}
                className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[0.86rem] text-[#dce2ea] underline decoration-[#d8b25a]/60 underline-offset-4 drop-shadow-[0_2px_10px_rgba(3,7,14,0.85)] transition-colors hover:text-[#e7c978] hover:decoration-[#e7c978]"
              >
                <span>{t.hero.hireLink}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
              </button>

              {renderProofStrip('desktop')}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          ref={deskCueRef}
          style={{ opacity: 1 }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-center"
        >
          <span className="whitespace-nowrap rounded-full border border-[#ebe5d8]/14 bg-[#070e18]/65 px-4 py-1.5 text-[0.75rem] tracking-[0.04em] text-[#e5eaf0]">
            {t.hero.scrollCue}
          </span>
          <ChevronDown className="scroll-cue-drift h-4 w-4 text-[#e7c978] motion-reduce:animate-none" />
        </div>

        {/* Engraved brushed-brass museum wall plaque (actionable once revealed) */}
        <div
          ref={deskPlaqueRef}
          style={{
            opacity: 0,
            transform: 'translate3d(-50%, 20px, 0)',
            pointerEvents: 'none',
            visibility: 'hidden',
          }}
          className="museum-plaque absolute bottom-5 left-1/2 z-20 w-[calc(100%-3rem)] max-w-2xl rounded-[6px] px-5 py-3 text-center will-change-transform"
        >
          <p className="font-display text-[1.22rem] font-medium leading-tight text-[#eed691]">
            {t.hero.plaqueTitle}
          </p>
          <p className="mt-0.5 text-[0.75rem] text-[#cbd3de]">{t.hero.plaqueMeta}</p>
          <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-[#d8b25a]/35 bg-[#d8b25a]/10 px-3 py-0.5 text-[0.75rem] font-medium text-[#f0d894]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e7c978]" aria-hidden="true" />
            <span>{t.hero.availabilityBadge}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
            <button
              type="button"
              onClick={onViewBeforeAfter}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-4 py-2 text-[0.8rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.hero.plaqueBeforeAfterCta}</span>
            </button>
            <button
              type="button"
              onClick={handleQuote}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#ebe5d8]/30 bg-[#0b1522]/75 px-4 py-2 text-[0.8rem] font-medium text-[#f2ece0] transition-colors hover:border-[#d8b25a] hover:bg-[#122236]"
            >
              <span>{t.hero.plaqueQuoteCta}</span>
              <ArrowIcon className="h-3.5 w-3.5 text-[#e7c978]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleRemoteRole}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2.5 text-[0.78rem] font-medium text-[#e5eaf0] underline decoration-[#d8b25a]/60 underline-offset-4 transition-colors hover:text-[#e7c978] hover:decoration-[#e7c978]"
            >
              <span>{t.hero.plaqueRemoteCta}</span>
              <ArrowIcon className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
