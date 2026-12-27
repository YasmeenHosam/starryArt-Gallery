import { Fragment, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns2,
  ExternalLink,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { Language, PortfolioProject } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { getResponsiveImageProps } from '../utils/image';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  onInquireSimilar: (project: PortfolioProject) => void;
  platePosition?: number;
  plateTotal?: number;
}

export function ProjectLightbox({
  project,
  lang,
  t,
  onClose,
  onNavigate,
  onInquireSimilar,
  platePosition,
  plateTotal,
}: ProjectLightboxProps) {
  const [viewMode, setViewMode] = useState<'slider' | 'side'>('slider');
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useFocusTrap(Boolean(project), panelRef, closeBtnRef);

  useEffect(() => {
    setViewMode('slider');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!onNavigate || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.activeElement?.getAttribute('role') === 'slider') return;

      if (e.key === 'ArrowRight') {
        onNavigate(isRtl ? 'prev' : 'next');
      } else if (e.key === 'ArrowLeft') {
        onNavigate(isRtl ? 'next' : 'prev');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate, isRtl]);

  if (!project) return null;

  const hasDifferentBefore = project.beforeImage !== project.afterImage;
  const localizedLocation = project.locationLocalized?.[lang] ?? project.location;
  const localizedDeliverables = project.deliverablesLocalized?.[lang] ?? project.deliverables;
  const localizedProfile = project.meta.profileLocalized?.[lang] ?? project.meta.profile;
  const localizedTempShift =
    project.meta.temperatureShiftLocalized?.[lang] ?? project.meta.temperatureShift;
  const localizedDynamicRange =
    project.meta.dynamicRangeLocalized?.[lang] ?? project.meta.dynamicRange;

  const hasCounter =
    typeof platePosition === 'number' && typeof plateTotal === 'number' && plateTotal > 0;
  const counterText = hasCounter
    ? t.lightbox.counterLabel
        .replace('{current}', String(platePosition))
        .replace('{total}', String(plateTotal))
    : null;

  const sideBeforeImg = getResponsiveImageProps(
    project.beforeImage,
    '(max-width: 1024px) 100vw, 40vw'
  );
  const sideAfterImg = getResponsiveImageProps(
    project.afterImage,
    '(max-width: 1024px) 100vw, 40vw'
  );
  const singleImg = getResponsiveImageProps(
    project.afterImage,
    '(max-width: 1024px) 100vw, 66vw'
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04080f]/88 p-3 sm:p-6 backdrop-blur-md"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[4px] border border-[#d8b25a]/34 bg-[#0c1725] shadow-[0_32px_90px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(242,220,155,0.08)]"
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#d8b25a]/18 bg-[#091320]/96 px-4 py-3.5 sm:px-6 sm:py-4 backdrop-blur-md">
          <div className="min-w-0 text-start">
            <h2
              id="lightbox-title"
              className="font-display text-[1.45rem] sm:text-[1.75rem] font-medium leading-tight text-[#f5f0e5] text-balance"
            >
              {project.title[lang]}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.78rem] text-[#d8b25a]">
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span className="bidi-isolate">{project.client}</span>
                <span aria-hidden="true" className="text-[#8f9cad]">
                  ·
                </span>
                <span className="bidi-isolate tabular-nums text-[#a8b3c2]">{project.year}</span>
                {localizedLocation ? (
                  <>
                    <span aria-hidden="true" className="text-[#8f9cad]">
                      ·
                    </span>
                    <span className="text-[#9faab8]">{localizedLocation}</span>
                  </>
                ) : null}
              </p>

              {counterText && (
                <span className="bidi-isolate tabular-nums inline-flex items-center rounded-[3px] border border-[#d8b25a]/32 bg-[#101e30] px-2 py-0.5 text-[0.75rem] font-medium tracking-[0.04em] text-[#e7c978]">
                  {counterText}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {hasDifferentBefore && (
              <div
                role="group"
                aria-label={`${t.lightbox.compareMode} / ${t.lightbox.sideBySideMode}`}
                className="flex items-center rounded-[4px] border border-[#d8b25a]/22 bg-[#070f19] p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'slider'}
                  onClick={() => setViewMode('slider')}
                  className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] px-2.5 sm:px-3 text-[0.76rem] font-medium transition-colors ${
                    viewMode === 'slider'
                      ? 'bg-[#d8b25a] text-[#0b1522]'
                      : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sm:hidden">{t.lightbox.compareShort}</span>
                  <span className="hidden sm:inline">{t.lightbox.compareMode}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'side'}
                  onClick={() => setViewMode('side')}
                  className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] px-2.5 sm:px-3 text-[0.76rem] font-medium transition-colors ${
                    viewMode === 'side'
                      ? 'bg-[#d8b25a] text-[#0b1522]'
                      : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
                  }`}
                >
                  <Columns2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sm:hidden">{t.lightbox.sideBySideShort}</span>
                  <span className="hidden sm:inline">{t.lightbox.sideBySideMode}</span>
                </button>
              </div>
            )}

            {onNavigate && (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="hidden lg:inline-flex items-center pe-1 text-[0.75rem] text-[#9faab8] whitespace-nowrap">
                  {t.lightbox.keysHint}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label={t.lightbox.previous}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#ebe5d8]/18 bg-[#101e30] text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                >
                  {isRtl ? (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label={t.lightbox.next}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#ebe5d8]/18 bg-[#101e30] text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.lightbox.close}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-[#d8b25a]/28 bg-[#122031] text-[#f5f0e5] transition-colors hover:border-[#d8b25a] hover:bg-[#d8b25a] hover:text-[#0b1522]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-8 p-4 sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {hasDifferentBefore && viewMode === 'slider' ? (
              <BeforeAfterSlider
                key={project.id}
                beforeSrc={project.beforeImage}
                afterSrc={project.afterImage}
                beforeLabel={t.lightbox.before}
                afterLabel={t.lightbox.after}
                alt={project.title[lang]}
                aspectClass="aspect-[4/3]"
                objectPosition={project.objectPosition}
                sizes="(max-width: 1024px) 100vw, 66vw"
                valueTextTemplate={t.comparison.sliderValueText}
                loadingLabel={t.comparison.imageLoading}
                errorLabel={t.comparison.imageError}
              />
            ) : hasDifferentBefore && viewMode === 'side' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <figure className="exhibition-plate-frame overflow-hidden bg-[#08101a]">
                  <img
                    {...sideBeforeImg}
                    alt={`${project.title[lang]} — ${t.lightbox.before}`}
                    decoding="async"
                    style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="border-t border-[#ebe5d8]/12 px-3.5 py-2.5 text-[0.78rem] font-medium text-[#b4becb]">
                    {t.lightbox.before}
                  </figcaption>
                </figure>
                <figure className="exhibition-plate-frame overflow-hidden bg-[#08101a] border-[#d8b25a]/45">
                  <img
                    {...sideAfterImg}
                    alt={`${project.title[lang]} — ${t.lightbox.after}`}
                    decoding="async"
                    style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="border-t border-[#d8b25a]/22 px-3.5 py-2.5 text-[0.78rem] font-medium text-[#f0d894]">
                    {t.lightbox.after}
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="exhibition-plate-frame overflow-hidden bg-[#08101a]">
                <img
                  {...singleImg}
                  alt={project.title[lang]}
                  decoding="async"
                  style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="space-y-4 text-start lg:col-span-4">
            <div>
              <p className="text-[0.94rem] leading-relaxed text-[#dbe2ea] text-pretty">
                {project.summary[lang]}
              </p>
            </div>

            <div className="border-t border-[#d8b25a]/16 pt-4">
              <h3 className="text-[0.82rem] font-medium text-[#e7c978]">
                {t.lightbox.gradingNotesTitle}
              </h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[#c3cbd6] text-pretty">
                {project.gradingNotes[lang]}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3.5 border-t border-[#d8b25a]/16 pt-4 text-[0.8rem]">
              <div>
                <dt className="text-[#96a3b4]">{t.lightbox.profileLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0]">{localizedProfile}</dd>
              </div>
              <div>
                <dt className="text-[#96a3b4]">{t.lightbox.temperatureLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0]">
                  <span className="bidi-isolate tabular-nums">{localizedTempShift}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[#96a3b4]">{t.lightbox.dynamicRangeLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0]">
                  <span className="bidi-isolate tabular-nums">{localizedDynamicRange}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[#96a3b4]">{t.lightbox.hoursLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0]">
                  <span className="bidi-isolate tabular-nums">{project.meta.retouchHours}</span>{' '}
                  {t.lightbox.hoursUnit}
                </dd>
              </div>
            </dl>

            <div className="border-t border-[#d8b25a]/16 pt-4">
              <h3 className="text-[0.82rem] font-medium text-[#9faab8]">
                {t.lightbox.deliverablesTitle}
              </h3>
              <ul className="mt-2 space-y-1.5 text-[0.82rem] text-[#dce2ea]">
                {localizedDeliverables.map((item, idx) => (
                  <li key={`${project.id}-del-${idx}`} className="flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#d8b25a]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.meta.software.length > 0 && (
              <div className="border-t border-[#d8b25a]/16 pt-3.5">
                <p className="text-[0.75rem] font-medium text-[#96a3b4]">
                  {t.lightbox.softwareTitle}
                </p>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.78rem] text-[#b9c4d2]">
                  {project.meta.software.map((sw, idx) => (
                    <Fragment key={sw}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#6f7d8f]">
                          ·
                        </span>
                      )}
                      <span className="bidi-isolate">{sw}</span>
                    </Fragment>
                  ))}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#d8b25a] px-5 py-3 text-[0.88rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <span>{t.lightbox.inquireSimilar}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              {project.adobeUrl && (
                <a
                  href={project.adobeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-[#ebe5d8]/22 px-5 py-2.5 text-[0.86rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#e7c978]"
                >
                  <span>{t.lightbox.externalLink}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
