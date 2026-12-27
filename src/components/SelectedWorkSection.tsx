import { ExternalLink, Maximize2 } from 'lucide-react';
import type { Language, PortfolioProject, ServiceId } from '../types/portfolio';
import { formatPlateCount, type Translations } from '../i18n/translations';
import { servicePillars } from '../data/portfolioData';
import { getResponsiveImageProps } from '../utils/image';

interface SelectedWorkSectionProps {
  lang: Language;
  t: Translations;
  projects: PortfolioProject[];
  adobePortfolioUrl: string;
  activeFilter: ServiceId | 'all';
  onFilterChange: (filter: ServiceId | 'all') => void;
  onOpenProject: (project: PortfolioProject) => void;
}

export function SelectedWorkSection({
  lang,
  t,
  projects,
  adobePortfolioUrl,
  activeFilter,
  onFilterChange,
  onOpenProject,
}: SelectedWorkSectionProps) {
  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const getCategoryTitle = (id: ServiceId) =>
    servicePillars.find((pillar) => pillar.id === id)?.title[lang] ?? id;

  return (
    <section
      id="work"
      className="relative z-10 scroll-mt-24 isolate bg-[#0b1522] py-20 sm:py-24 px-5 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-start">
            <h2 className="text-balance font-display text-[2.35rem] sm:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.work.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-pretty text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.work.description}
            </p>
          </div>

          <a
            href={adobePortfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-link inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[0.86rem] font-medium text-[#e7c978] underline decoration-[#d8b25a]/45 transition-colors hover:text-[#f5dfa0]"
          >
            <span>{t.work.viewPortfolio}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label={t.work.title}
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={activeFilter === 'all'}
              onClick={() => onFilterChange('all')}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] px-4 py-2 text-[0.8rem] font-medium transition-all focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2 ${
                activeFilter === 'all'
                  ? 'border border-[#d8b25a] bg-[#d8b25a] text-[#0b1522]'
                  : 'border border-[#ebe5d8]/16 bg-[#101d2e] text-[#c7cfda] hover:border-[#d8b25a]/50 hover:text-[#f5f0e5]'
              }`}
            >
              {t.work.allFilter}
            </button>

            {servicePillars.map((pillar) => {
              const selected = activeFilter === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  aria-label={pillar.title[lang]}
                  aria-pressed={selected}
                  onClick={() => onFilterChange(pillar.id)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] px-4 py-2 text-[0.8rem] font-medium transition-all focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2 ${
                    selected
                      ? 'border border-[#d8b25a] bg-[#d8b25a] text-[#0b1522]'
                      : 'border border-[#ebe5d8]/16 bg-[#101d2e] text-[#c7cfda] hover:border-[#d8b25a]/50 hover:text-[#f5f0e5]'
                  }`}
                >
                  {t.work.filterShort[pillar.id]}
                </button>
              );
            })}
          </div>

          <span className="text-[0.8rem] text-[#9faab8] tabular-nums">
            {formatPlateCount(lang, filtered.length)}
          </span>
        </div>

        {/* Gallery Grid or Empty Exhibition State */}
        {filtered.length === 0 ? (
          <div className="exhibition-plate mt-9 flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
            <p className="text-pretty font-display text-[1.45rem] font-medium text-[#f4efe4]">
              {t.work.emptyTitle}
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#d8b25a]/55 bg-[#d8b25a]/10 px-5 py-2.5 text-[0.84rem] font-medium text-[#f1d994] transition-colors hover:bg-[#d8b25a] hover:text-[#0b1522] focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2"
            >
              {t.work.emptyReset}
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => {
              const imageProps = getResponsiveImageProps(
                project.afterImage,
                '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
              );
              const plateNum = String(idx + 1).padStart(2, '0');
              const locationLabel =
                project.locationLocalized?.[lang] ?? project.location ?? t.work.openCase;

              return (
                <article
                  key={project.id}
                  className="exhibition-plate group relative overflow-hidden transition-all duration-400 hover:border-[#d8b25a]/60 hover:-translate-y-1 has-[button:focus-visible]:border-[#d8b25a]/60 has-[button:focus-visible]:-translate-y-1 has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-[#e7c978] has-[button:focus-visible]:outline-offset-2"
                >
                  {/* Inset museum mat padding framing each plate */}
                  <div className="p-2 pb-0">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] border border-[#ebe5d8]/10 bg-[#08101a]">
                      <img
                        {...imageProps}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#070e18]/72 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute end-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-[3px] border border-[#d8b25a]/45 bg-[#070e18]/84 px-2.5 py-1 text-[0.75rem] font-medium text-[#f2ece0] opacity-85 backdrop-blur-sm transition-opacity duration-300 sm:opacity-75 group-hover:opacity-100 group-focus-within:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-[#e7c978]" aria-hidden="true" />
                        <span>{t.work.compareBadge}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 text-start">
                    <div className="flex items-center justify-between gap-2 text-[0.75rem]">
                      <span className="text-[#e7c978] tabular-nums shrink-0">
                        {t.work.plateLabel} {plateNum}
                      </span>
                      <span className="bidi-isolate text-[#8f9cad] tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <div className="mt-1 text-[0.75rem] text-[#c7b37e] truncate">
                      {getCategoryTitle(project.category)}
                    </div>

                    <h3 className="mt-1.5 text-balance font-display text-[1.42rem] font-medium leading-[1.2] text-[#f5f0e5]">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        aria-label={`${project.title[lang]} — ${t.work.openCase}`}
                        className="cursor-pointer text-start transition-colors after:absolute after:inset-0 after:z-10 after:content-[''] hover:text-[#f7e3ab] focus-visible:outline-none"
                      >
                        {project.title[lang].replace(' — ', '\u00A0— ')}
                      </button>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-pretty text-[0.83rem] leading-relaxed text-[#bfc8d4]">
                      {project.summary[lang]}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#ebe5d8]/10 pt-3 text-[0.75rem]">
                      <span className="text-[#9faab8] truncate">{project.client}</span>
                      <span className="text-[#e7c978] shrink-0">{locationLabel}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="museum-divider mx-auto mt-24 max-w-7xl" aria-hidden="true" />
    </section>
  );
}
