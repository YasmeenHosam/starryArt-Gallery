import { useState } from 'react';
import { ArrowLeft, ArrowRight, SlidersHorizontal } from 'lucide-react';
import type { Language, PortfolioProject } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { getResponsiveImageProps } from '../utils/image';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface FeaturedComparisonSectionProps {
  lang: Language;
  t: Translations;
  projects: PortfolioProject[];
  onInspectProject: (project: PortfolioProject) => void;
}

export function FeaturedComparisonSection({
  lang,
  t,
  projects,
  onInspectProject,
}: FeaturedComparisonSectionProps) {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const items = featured.length > 0 ? featured : projects.slice(0, 4);
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? '');

  const foundIdx = items.findIndex((p) => p.id === selectedId);
  const activeIdx = foundIdx >= 0 ? foundIdx : 0;
  const active = items[activeIdx];
  if (!active) return null;

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const activePlateNum = String(activeIdx + 1).padStart(2, '0');

  const profileValue = active.meta.profileLocalized?.[lang] ?? active.meta.profile;
  const temperatureValue =
    active.meta.temperatureShiftLocalized?.[lang] ?? active.meta.temperatureShift;
  const dynamicRangeValue =
    active.meta.dynamicRangeLocalized?.[lang] ?? active.meta.dynamicRange;

  return (
    <section
      id="before-after"
      className="relative z-10 scroll-mt-24 isolate bg-[#0b1522] py-16 sm:py-20 lg:py-16 px-5 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-start">
            <h2 className="text-balance font-display text-[2.35rem] sm:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.comparison.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-pretty text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.comparison.description}
            </p>
          </div>
          <p className="inline-flex items-center gap-2 text-[0.8rem] text-[#d8b25a] shrink-0">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">{t.comparison.dragHintTouch}</span>
            <span className="hidden sm:inline">{t.comparison.dragHint}</span>
          </p>
        </div>

        {/* Labeled 4-study selector strip kept visible above the fold alongside the slider */}
        <div className="mt-7">
          <p className="mb-2.5 text-[0.78rem] text-[#9faab8]">{t.comparison.selectStudy}</p>
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
            {items.map((item, idx) => {
              const selected = item.id === active.id;
              const plateNum = String(idx + 1).padStart(2, '0');
              const shortTitle = item.title[lang].split('—')[0].trim();
              const thumbProps = getResponsiveImageProps(
                item.afterImage,
                '(max-width: 1024px) 50vw, 22vw'
              );

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-label={`${t.comparison.platePrefix} ${plateNum}: ${item.title[lang]}`}
                  aria-pressed={selected}
                  className={`group flex min-h-[44px] cursor-pointer flex-col sm:flex-row sm:items-center overflow-hidden rounded-[4px] border bg-[#0e1a29] text-start transition-all focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2 ${
                    selected
                      ? 'border-[#e7c978] ring-1 ring-[#d8b25a]/45'
                      : 'border-[#ebe5d8]/14 opacity-78 hover:opacity-100 hover:border-[#d8b25a]/50'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#08101a] sm:aspect-[4/3] sm:w-20 xl:w-24">
                    <img
                      {...thumbProps}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 items-center gap-1.5 border-t border-[#ebe5d8]/10 bg-[#0b1522] px-2.5 py-2 sm:flex-col sm:items-start sm:justify-center sm:gap-0.5 sm:border-t-0 sm:bg-transparent sm:px-3">
                    <span className="shrink-0 text-[0.75rem] font-medium text-[#e7c978] tabular-nums">
                      <span className="hidden sm:inline">{t.comparison.platePrefix} </span>
                      <span className="bidi-isolate">{plateNum}</span>
                    </span>
                    <span className="truncate text-[0.75rem] text-[#dce2ea] sm:w-full">
                      {shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive pixel-aligned slider plate */}
          <div className="lg:col-span-8">
            <BeforeAfterSlider
              key={active.id}
              beforeSrc={active.beforeImage}
              afterSrc={active.afterImage}
              beforeLabel={t.comparison.beforeLabel}
              afterLabel={t.comparison.afterLabel}
              alt={active.title[lang]}
              initialPosition={48}
              aspectClass="aspect-[4/3] lg:aspect-[16/10]"
              objectPosition={active.objectPosition}
              valueTextTemplate={t.comparison.sliderValueText}
              loadingLabel={t.comparison.imageLoading}
              errorLabel={t.comparison.imageError}
            />
          </div>

          {/* Museum catalog plate metadata */}
          <div className="flex flex-col gap-6 lg:col-span-4 text-start">
            <div className="exhibition-plate p-6">
              <div className="flex items-center justify-between gap-3 text-[0.75rem]">
                <span className="text-[#e7c978] tabular-nums">
                  {t.comparison.platePrefix} {activePlateNum}
                </span>
                <span className="bidi-isolate tabular-nums text-[#9faab8]">{active.year}</span>
              </div>

              <div className="mt-1.5 text-[0.76rem] text-[#a9b4c2]">{active.client}</div>

              <h3 className="mt-2 text-balance font-display text-[1.78rem] font-medium leading-[1.16] text-[#f5f0e5]">
                {active.title[lang]}
              </h3>

              <p className="mt-3 text-pretty text-[0.88rem] leading-relaxed text-[#c3cbd6]">
                {active.gradingNotes[lang]}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#ebe5d8]/10 pt-4 text-[0.8rem]">
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.profileLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8]">{profileValue}</dd>
                </div>
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.temperatureLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8]">
                    <span className="bidi-isolate tabular-nums">{temperatureValue}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.dynamicRangeLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8]">
                    <span className="bidi-isolate tabular-nums">{dynamicRangeValue}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.hoursLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8]">
                    <span className="bidi-isolate tabular-nums">{active.meta.retouchHours}</span>{' '}
                    {t.lightbox.hoursUnit}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onInspectProject(active)}
                className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#d8b25a]/55 bg-[#d8b25a]/10 px-5 py-2.5 text-[0.84rem] font-medium text-[#f1d994] transition-all hover:bg-[#d8b25a] hover:text-[#0b1522] focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2"
              >
                <span>{t.comparison.inspectProject}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="museum-divider mx-auto mt-20 max-w-7xl" aria-hidden="true" />
    </section>
  );
}
