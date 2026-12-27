import { useEffect, useState } from 'react';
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
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  onInquireSimilar: (project: PortfolioProject) => void;
}

export function ProjectLightbox({
  project,
  lang,
  t,
  onClose,
  onNavigate,
  onInquireSimilar,
}: ProjectLightboxProps) {
  const [viewMode, setViewMode] = useState<'slider' | 'side'>('slider');
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setViewMode('slider');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (onNavigate && e.key === 'ArrowRight' && document.activeElement?.getAttribute('role') !== 'slider') {
        onNavigate(isRtl ? 'prev' : 'next');
      }
      if (onNavigate && e.key === 'ArrowLeft' && document.activeElement?.getAttribute('role') !== 'slider') {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04080f]/88 p-4 sm:p-6 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[18px] border border-[#d8b25a]/30 bg-[#0d1928] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#ebe5d8]/12 bg-[#0a1421]/95 px-5 py-4 backdrop-blur-md">
          <div className="text-start min-w-0">
            <h2 className="font-display text-[1.5rem] sm:text-[1.75rem] font-medium leading-tight text-[#f5f0e5] truncate">
              {project.title[lang]}
            </h2>
            <p className="text-[0.78rem] text-[#d8b25a]">
              {project.client} · <span className="tabular-nums text-[#a8b3c2]">{project.year}</span>
              {project.location ? <span className="text-[#8f9cad]"> · {project.location}</span> : null}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {hasDifferentBefore && (
              <div className="flex items-center rounded-full border border-[#ebe5d8]/14 bg-[#070f19] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('slider')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.74rem] font-medium transition-colors ${
                    viewMode === 'slider'
                      ? 'bg-[#d8b25a] text-[#0b1522]'
                      : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.lightbox.compareMode}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('side')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.74rem] font-medium transition-colors ${
                    viewMode === 'side'
                      ? 'bg-[#d8b25a] text-[#0b1522]'
                      : 'text-[#c3cbd6] hover:text-[#f5f0e5]'
                  }`}
                >
                  <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.lightbox.sideBySideMode}</span>
                </button>
              </div>
            )}

            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label={t.lightbox.previous}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/16 text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
                >
                  {isRtl ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label={t.lightbox.next}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/16 text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
                >
                  {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.lightbox.close}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/18 bg-[#122031] text-[#f5f0e5] transition-colors hover:border-[#d8b25a] hover:bg-[#d8b25a] hover:text-[#0b1522]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {hasDifferentBefore && viewMode === 'slider' ? (
              <BeforeAfterSlider
                beforeSrc={project.beforeImage}
                afterSrc={project.afterImage}
                beforeLabel={t.lightbox.before}
                afterLabel={t.lightbox.after}
                alt={project.title[lang]}
                aspectClass="aspect-[4/3]"
                objectPosition={project.objectPosition}
              />
            ) : hasDifferentBefore && viewMode === 'side' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-[12px] border border-[#ebe5d8]/14 bg-[#08101a]">
                  <img
                    src={project.beforeImage}
                    alt={`${project.title[lang]} — ${t.lightbox.before}`}
                    style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-3.5 py-2 text-[0.76rem] text-[#b4becb]">
                    {t.lightbox.before}
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-[12px] border border-[#d8b25a]/40 bg-[#08101a]">
                  <img
                    src={project.afterImage}
                    alt={`${project.title[lang]} — ${t.lightbox.after}`}
                    style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-3.5 py-2 text-[0.76rem] text-[#f0d894]">
                    {t.lightbox.after}
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="overflow-hidden rounded-[12px] border border-[#ebe5d8]/14 bg-[#08101a]">
                <img
                  src={project.afterImage}
                  alt={project.title[lang]}
                  style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-4 text-start">
            <div>
              <p className="text-[0.92rem] leading-relaxed text-[#dbe2ea]">
                {project.summary[lang]}
              </p>
            </div>

            <div className="border-t border-[#ebe5d8]/10 pt-5">
              <h3 className="text-[0.8rem] font-medium text-[#e7c978]">
                {t.lightbox.gradingNotesTitle}
              </h3>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-[#c3cbd6]">
                {project.gradingNotes[lang]}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 border-t border-[#ebe5d8]/10 pt-5 text-[0.8rem]">
              <div>
                <dt className="text-[#8f9cad]">{t.lightbox.profileLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0]">{project.meta.profile}</dd>
              </div>
              <div>
                <dt className="text-[#8f9cad]">{t.lightbox.temperatureLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0] tabular-nums">
                  {project.meta.temperatureShift}
                </dd>
              </div>
              <div>
                <dt className="text-[#8f9cad]">{t.lightbox.dynamicRangeLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0] tabular-nums">
                  {project.meta.dynamicRange}
                </dd>
              </div>
              <div>
                <dt className="text-[#8f9cad]">{t.lightbox.hoursLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#f2ece0] tabular-nums">
                  {project.meta.retouchHours} {t.lightbox.hoursUnit}
                </dd>
              </div>
            </dl>

            <div className="border-t border-[#ebe5d8]/10 pt-5">
              <h3 className="text-[0.8rem] font-medium text-[#9faab8]">
                {t.lightbox.deliverablesTitle}
              </h3>
              <ul className="mt-2 space-y-1.5 text-[0.82rem] text-[#dce2ea]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d8b25a]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.meta.software.map((sw) => (
                <span
                  key={sw}
                  className="rounded-full border border-[#ebe5d8]/14 bg-[#122236] px-3 py-1 text-[0.74rem] text-[#d6dde6]"
                >
                  {sw}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d8b25a] px-5 py-3 text-[0.86rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <span>{t.lightbox.inquireSimilar}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              {project.adobeUrl && (
                <a
                  href={project.adobeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#ebe5d8]/20 px-5 py-2.5 text-[0.84rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a]"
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
