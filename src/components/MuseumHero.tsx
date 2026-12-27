import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { HERO_ARTWORK_SRC } from '../data/portfolioData';
import { LivingStarryCanvas } from './LivingStarryCanvas';

interface MuseumHeroProps {
  lang: Language;
  t: Translations;
  onExploreServices: () => void;
  onViewBeforeAfter: () => void;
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
}: MuseumHeroProps) {
  const desktopSectionRef = useRef<HTMLElement>(null);
  const mobileSectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isPortraitLayout, setIsPortraitLayout] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 || (window.innerWidth < 1024 && window.innerHeight > window.innerWidth))
  );

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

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

  // Direct scroll-progress binding (no double-inertia spring lag with Lenis or native touch scroll)
  const { scrollYProgress: desktopScroll } = useScroll({
    target: desktopSectionRef,
    offset: ['start start', 'end end'],
  });

  const deskFrameScale = useTransform(desktopScroll, [0, 0.72, 1], [1.03, 0.56, 0.545]);
  const deskFrameY = useTransform(desktopScroll, [0, 0.72, 1], ['0%', '-3%', '-3%']);
  const deskBezelOpacity = useTransform(desktopScroll, [0.06, 0.36], [0, 1]);
  const deskCopyOpacity = useTransform(desktopScroll, [0, 0.28], [1, 0]);
  const deskCopyY = useTransform(desktopScroll, [0, 0.32], [0, -42]);
  const deskCopyPointer = useTransform(desktopScroll, (v) => (v > 0.26 ? 'none' : 'auto'));
  const deskScrimOpacity = useTransform(desktopScroll, [0, 0.34], [1, 0.08]);
  const deskSpotlightOpacity = useTransform(desktopScroll, [0.16, 0.58], [0, 1]);
  const deskLampOpacity = useTransform(desktopScroll, [0.24, 0.56], [0, 1]);
  const deskLampY = useTransform(desktopScroll, [0.22, 0.56], [-22, 0]);
  const deskPlaqueOpacity = useTransform(desktopScroll, [0.38, 0.7], [0, 1]);
  const deskPlaqueY = useTransform(desktopScroll, [0.38, 0.7], [20, 0]);
  const deskScrollCueOpacity = useTransform(desktopScroll, [0, 0.14], [1, 0]);

  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileSectionRef,
    offset: ['start start', 'end end'],
  });

  const mobPaintScale = useTransform(mobileScroll, [0, 0.7, 1], [1, 0.85, 0.83]);
  const mobPaintY = useTransform(mobileScroll, [0, 0.7, 1], [0, 22, 22]);
  const mobFrameOpacity = useTransform(mobileScroll, [0.06, 0.44], [0, 1]);
  const mobLampOpacity = useTransform(mobileScroll, [0.18, 0.52], [0, 1]);
  const mobCopyOpacity = useTransform(mobileScroll, [0, 0.3], [1, 0]);
  const mobCopyY = useTransform(mobileScroll, [0, 0.32], [0, 24]);
  const mobCopyPointer = useTransform(mobileScroll, (v) => (v > 0.28 ? 'none' : 'auto'));
  const mobPlaqueOpacity = useTransform(mobileScroll, [0.34, 0.68], [0, 1]);
  const mobPlaqueY = useTransform(mobileScroll, [0.34, 0.68], [16, 0]);
  const mobCueOpacity = useTransform(mobileScroll, [0, 0.14], [1, 0]);

  if (prefersReducedMotion) {
    return (
      <section id="home" className="museum-wall relative pt-24 pb-16 sm:pt-28 sm:pb-20 px-5 sm:px-8 lg:px-10">
        <div className="museum-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-5xl">
            <div className="gilt-frame-outer rounded-[4px] p-2.5 sm:p-5">
              <div className="gilt-frame-ridge p-1.5 sm:p-3">
                <div className="gilt-frame-liner p-1.5 sm:p-2">
                  <div className="aspect-[16/9] w-full">
                    <LivingStarryCanvas
                      src={HERO_ARTWORK_SRC}
                      alt="Starry Night oil painting with Vincent van Gogh portrait inside Starry Art museum gallery"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="museum-plaque mx-auto mt-5 max-w-md rounded-[6px] px-5 py-3 text-center">
              <p className="font-display text-lg text-[#eed691]">{t.hero.plaqueTitle}</p>
              <p className="mt-0.5 text-xs text-[#c7cfda]">{t.hero.plaqueMeta}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-[0.72rem] text-[#e7c978]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e7c978]" aria-hidden="true" />
                {t.hero.availabilityBadge}
              </p>
            </div>
          </div>

          <div className="mt-10 max-w-2xl text-start">
            <h1 className="font-display brush-underline text-5xl sm:text-7xl font-medium tracking-[-0.02em] text-[#f4efe4]">
              {t.hero.headline}
            </h1>
            <p className="mt-5 text-xl font-medium text-[#ebe5d8]">{t.hero.subtitle}</p>
            <p className="mt-3 max-w-[60ch] text-[0.96rem] leading-relaxed text-[#c6cdd7]">
              {t.hero.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-6 py-3 text-sm font-medium text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onViewBeforeAfter}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#ebe5d8]/28 bg-[#0b1522]/60 px-6 py-3 text-sm font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Mobile & portrait tablet: entire living 16:9 Starry Night fits uncropped, then zooms into museum frame
  if (isPortraitLayout) {
  return (
    <section
      id="home"
      ref={mobileSectionRef}
      className="relative z-0 isolate h-[165svh] w-full bg-[#070e18]"
    >
      <div className="museum-wall sticky top-0 flex h-[100svh] w-full flex-col justify-start overflow-hidden pt-[72px] pb-4">
        <motion.div
          style={{ opacity: mobLampOpacity }}
          aria-hidden="true"
          className="museum-spotlight pointer-events-none absolute inset-0"
        />

        {/* Painting + Lamp + Plaque column (stays cleanly inside frame bounds) */}
        <div className="relative z-10 flex w-full shrink-0 flex-col items-center pt-1">
          {/* Brass picture light */}
          <motion.div
            style={{ opacity: mobLampOpacity }}
            aria-hidden="true"
            className="pointer-events-none mb-2 flex flex-col items-center"
          >
            <div className="h-2.5 w-[2px] bg-gradient-to-b from-[#6e521d] to-[#d8b25a]" />
            <div className="brass-lamp-bar h-2 w-24 rounded-full" />
            <div className="h-3.5 w-36 rounded-b-full bg-gradient-to-b from-[#f3d485]/35 to-transparent" />
          </motion.div>

          {/* Full 16:9 living painting zooming smoothly into gold frame */}
          <motion.div
            style={{ scale: mobPaintScale, y: mobPaintY }}
            className="relative w-full will-change-transform transform-gpu"
          >
            <motion.div
              style={{ opacity: mobFrameOpacity }}
              aria-hidden="true"
              className="gilt-frame-outer pointer-events-none absolute inset-[-12px] rounded-[4px]"
            >
              <div className="gilt-frame-ridge h-full w-full p-[7px]">
                <div className="gilt-frame-liner h-full w-full border border-[#d8b25a]/45" />
              </div>
            </motion.div>

            <div className="relative w-full aspect-[16/9]">
              <LivingStarryCanvas
                src={HERO_ARTWORK_SRC}
                alt="Animated Starry Night oil painting with Vincent van Gogh side-profile portrait in the Starry Art museum gallery"
              />
              <motion.div
                style={{ opacity: mobCopyOpacity }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b1522] to-transparent"
              />
            </div>
          </motion.div>

          {/* Engraved brushed-brass plaque — fades in after hero copy clears */}
          <motion.div
            style={{ opacity: mobPlaqueOpacity, y: mobPlaqueY }}
            className="museum-plaque mt-10 w-[calc(100%-2.5rem)] max-w-sm rounded-[6px] px-4 py-2.5 text-center"
          >
            <p className="font-display text-[1.08rem] font-medium leading-tight text-[#eed691]">
              {t.hero.plaqueTitle}
            </p>
            <p className="mt-0.5 text-[0.71rem] text-[#cbd3de]">{t.hero.plaqueMeta}</p>
            <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#d8b25a]/35 bg-[#d8b25a]/10 px-2.5 py-0.5 text-[0.67rem] font-medium text-[#f0d894]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e7c978]" aria-hidden="true" />
              <span>{t.hero.availabilityBadge}</span>
            </div>
          </motion.div>
        </div>

        {/* Mobile/tablet hero copy — positioned relative to available bottom space so it never collides with painting or scroll cue */}
        <motion.div
          style={{ opacity: mobCopyOpacity, y: mobCopyY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[calc(72px+26px+56.25vw)] z-20 mx-auto flex w-full max-w-2xl flex-col justify-between px-5 pt-5 pb-4 sm:px-10 sm:pt-7 text-start"
        >
          <motion.div style={{ pointerEvents: mobCopyPointer }}>
            <h1 className="font-display brush-underline text-[2.65rem] sm:text-[3.5rem] font-medium leading-[0.98] tracking-[-0.02em] text-[#f5f0e6]">
              {t.hero.headline}
            </h1>
            <p className="mt-3.5 font-display text-[1.22rem] sm:text-[1.48rem] font-medium leading-snug text-[#f2ece0]">
              {t.hero.subtitle}
            </p>
            <p className="mt-2 text-[0.86rem] sm:text-[0.94rem] leading-relaxed text-[#c6ced9]">
              {t.hero.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-5 py-2.5 text-[0.82rem] font-semibold text-[#0b1522] shadow-[0_10px_24px_rgba(5,10,18,0.45)]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onViewBeforeAfter}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#ebe5d8]/32 bg-[#0b1522]/78 px-5 py-2.5 text-[0.82rem] font-medium text-[#f2ece0]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#e7c978]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: mobCueOpacity }}
            aria-hidden="true"
            className="pointer-events-none flex flex-col items-center gap-1 pt-2"
          >
            <span className="rounded-full border border-[#ebe5d8]/14 bg-[#070e18]/75 px-3 py-1 text-[0.68rem] text-[#e5eaf0] whitespace-nowrap">
              {t.hero.scrollCue}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#e7c978] animate-bounce" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
  }

  // Desktop & landscape tablet museum zoom-out stage
  return (
    <section
      id="home"
      ref={desktopSectionRef}
      className="relative z-0 isolate h-[205vh] w-full bg-[#070e18]"
    >
      <div className="museum-wall sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        {/* Horizontal museum picture rail */}
        <motion.div
          style={{ opacity: deskSpotlightOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[6.5%] h-px bg-gradient-to-r from-transparent via-[#d8b25a]/28 to-transparent"
        />

        {/* Warm overhead spotlight cone */}
        <motion.div
          style={{ opacity: deskSpotlightOpacity }}
          aria-hidden="true"
          className="museum-spotlight pointer-events-none absolute inset-0"
        />

        {/* Subtle drifting golden spotlight dust motes */}
        <motion.div
          style={{ opacity: deskSpotlightOpacity }}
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
        </motion.div>

        {/* Quiet gallery wall edge vignette */}
        <motion.div
          style={{ opacity: deskSpotlightOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b1522] to-transparent" />
          <div className="absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-[#050a12]/70 to-transparent" />
          <div className="absolute inset-y-0 end-0 w-24 bg-gradient-to-l from-[#050a12]/70 to-transparent" />
        </motion.div>

        {/* Overhead brass picture light bar */}
        <motion.div
          style={{ opacity: deskLampOpacity, y: deskLampY }}
          aria-hidden="true"
          className="pointer-events-none absolute top-[6.8%] left-1/2 z-20 -translate-x-1/2 flex flex-col items-center will-change-transform"
        >
          <div className="h-3 w-[2px] bg-gradient-to-b from-[#6e521d] to-[#d8b25a]" />
          <div className="brass-lamp-bar h-3 w-44 lg:w-52 rounded-full" />
          <div className="mt-0.5 h-7 w-64 lg:w-72 rounded-b-full bg-gradient-to-b from-[#f3d485]/30 via-[#d8b25a]/10 to-transparent" />
        </motion.div>

        {/* Zooming Living Painting & Ornate Museum Frame */}
        <motion.div
          style={{ scale: deskFrameScale, y: deskFrameY }}
          className="relative z-10 flex h-full w-full items-center justify-center will-change-transform transform-gpu"
        >
          <div className="relative h-full w-full flex items-center justify-center">
            <motion.div
              style={{ opacity: deskBezelOpacity }}
              aria-hidden="true"
              className="gilt-frame-outer pointer-events-none absolute inset-[-36px] lg:inset-[-44px] rounded-[4px]"
            >
              <div className="gilt-frame-ridge h-full w-full p-[18px] lg:p-[22px]">
                <div className="gilt-frame-liner h-full w-full border border-[#d8b25a]/45" />
              </div>
            </motion.div>

            <div className="relative h-full w-full">
              <LivingStarryCanvas
                src={HERO_ARTWORK_SRC}
                alt="Animated Starry Night oil painting with Vincent van Gogh side-profile portrait in the Starry Art museum gallery"
              />

              <motion.div
                style={{ opacity: deskScrimOpacity }}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  isRtl
                    ? 'bg-gradient-to-l from-[#070f1b]/88 via-[#0a1626]/54 to-transparent'
                    : 'bg-gradient-to-r from-[#070f1b]/88 via-[#0a1626]/54 to-transparent'
                }`}
              />
              <motion.div
                style={{ opacity: deskScrimOpacity }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0b1522]/85 via-[#0b1522]/28 to-transparent"
              />
            </div>
          </div>
        </motion.div>

        {/* Hero Typography Overlay */}
        <motion.div
          style={{ opacity: deskCopyOpacity, y: deskCopyY }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center will-change-transform"
        >
          <div className="mx-auto w-full max-w-7xl px-8 lg:px-10 pt-16">
            <motion.div style={{ pointerEvents: deskCopyPointer }} className="max-w-xl text-start">
              <h1 className="font-display brush-underline text-[4.6rem] lg:text-[5.75rem] font-medium leading-[0.98] tracking-[-0.025em] text-[#f5f0e6] drop-shadow-[0_6px_26px_rgba(3,7,14,0.65)]">
                {t.hero.headline}
              </h1>

              <p className="mt-7 font-display text-[1.65rem] lg:text-[1.75rem] font-medium leading-snug text-[#f2ece0] drop-shadow-[0_3px_14px_rgba(3,7,14,0.75)]">
                {t.hero.subtitle}
              </p>

              <p className="mt-3 max-w-[46ch] text-[1rem] leading-relaxed text-[#dce2ea] drop-shadow-[0_2px_12px_rgba(3,7,14,0.85)]">
                {t.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#d8b25a] px-6 py-3 text-[0.88rem] font-semibold text-[#0b1522] shadow-[0_10px_28px_rgba(5,10,18,0.45)] transition-all hover:bg-[#e8ca7a] hover:-translate-y-0.5"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onViewBeforeAfter}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#ebe5d8]/36 bg-[#0b1522]/65 px-6 py-3 text-[0.88rem] font-medium text-[#f2ece0] transition-all hover:border-[#e7c978] hover:bg-[#122236]/85 hover:-translate-y-0.5"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#e7c978]" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: deskScrollCueOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 text-center"
        >
          <span className="rounded-full border border-[#ebe5d8]/14 bg-[#070e18]/65 px-4 py-1.5 text-[0.74rem] tracking-[0.04em] text-[#e5eaf0] whitespace-nowrap">
            {t.hero.scrollCue}
          </span>
          <ChevronDown className="h-4 w-4 text-[#e7c978] animate-bounce" />
        </motion.div>

        {/* Engraved brushed-brass museum wall plaque */}
        <motion.div
          style={{ opacity: deskPlaqueOpacity, y: deskPlaqueY }}
          className="museum-plaque absolute bottom-6 left-1/2 z-20 w-[calc(100%-3rem)] max-w-md -translate-x-1/2 rounded-[6px] px-5 py-3 text-center will-change-transform"
        >
          <p className="font-display text-[1.24rem] font-medium leading-tight text-[#eed691]">
            {t.hero.plaqueTitle}
          </p>
          <p className="mt-0.5 text-[0.74rem] text-[#cbd3de]">{t.hero.plaqueMeta}</p>
          <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-[#d8b25a]/35 bg-[#d8b25a]/10 px-3 py-0.5 text-[0.7rem] font-medium text-[#f0d894]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e7c978]" aria-hidden="true" />
            <span>{t.hero.availabilityBadge}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
