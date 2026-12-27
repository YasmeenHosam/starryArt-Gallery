import { useState } from 'react';
import { ArrowLeft, ArrowRight, SlidersHorizontal } from 'lucide-react';
import type { Language, PortfolioProject } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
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

  const active = items.find((p) => p.id === selectedId) ?? items[0];
  if (!active) return null;

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="before-after"
      className="relative z-10 isolate bg-[#0b1522] py-20 sm:py-24 px-5 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-start">
            <h2 className="font-display text-[2.35rem] sm:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.comparison.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.comparison.description}
            </p>
          </div>
          <p className="inline-flex items-center gap-2 text-[0.8rem] text-[#d8b25a] shrink-0">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.comparison.dragHint}</span>
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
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
              aspectClass="aspect-[4/3]"
              objectPosition={active.objectPosition}
            />
          </div>

          {/* Museum catalog plate metadata + selector */}
          <div className="flex flex-col gap-6 lg:col-span-4 text-start">
            <div className="rounded-[14px] border border-[#ebe5d8]/12 bg-[#101e2f] p-6">
              <div className="flex items-center justify-between gap-3 text-[0.76rem] text-[#e7c978]">
                <span>{active.client}</span>
                <span className="tabular-nums text-[#9faab8]">{active.year}</span>
              </div>

              <h3 className="mt-2 font-display text-[1.8rem] font-medium leading-[1.16] text-[#f5f0e5]">
                {active.title[lang]}
              </h3>

              <p className="mt-3 text-[0.88rem] leading-relaxed text-[#c3cbd6]">
                {active.gradingNotes[lang]}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#ebe5d8]/10 pt-4 text-[0.8rem]">
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.profileLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8]">{active.meta.profile}</dd>
                </div>
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.temperatureLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8] tabular-nums">
                    {active.meta.temperatureShift}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.dynamicRangeLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8] tabular-nums">
                    {active.meta.dynamicRange}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8f9cad]">{t.lightbox.hoursLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#ebe5d8] tabular-nums">
                    {active.meta.retouchHours} {t.lightbox.hoursUnit}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onInspectProject(active)}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#d8b25a]/55 bg-[#d8b25a]/10 px-5 py-2.5 text-[0.84rem] font-medium text-[#f1d994] transition-all hover:bg-[#d8b25a] hover:text-[#0b1522]"
              >
                <span>{t.comparison.inspectProject}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Study selector thumbnails */}
            <div>
              <p className="mb-3 text-[0.78rem] text-[#9faab8]">{t.comparison.selectStudy}</p>
              <div className="grid grid-cols-4 gap-2.5">
                {items.map((item) => {
                  const selected = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-label={item.title[lang]}
                      aria-pressed={selected}
                      className={`group relative cursor-pointer overflow-hidden rounded-[10px] aspect-[4/3] border transition-all ${
                        selected
                          ? 'border-[#e7c978] ring-2 ring-[#d8b25a]/35'
                          : 'border-[#ebe5d8]/12 opacity-65 hover:opacity-100 hover:border-[#ebe5d8]/40'
                      }`}
                    >
                      <img
                        src={item.afterImage}
                        alt={item.title[lang]}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="museum-divider mx-auto mt-24 max-w-7xl" aria-hidden="true" />
    </section>
  );
}
